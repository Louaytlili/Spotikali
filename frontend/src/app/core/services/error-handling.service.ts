import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AppError {
  id: string;
  type: 'network' | 'auth' | 'player' | 'ui' | 'system';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  details?: any;
  timestamp: Date;
  resolved: boolean;
  retryable: boolean;
  userFriendlyMessage: string;
}

export interface ErrorContext {
  component?: string;
  action?: string;
  userId?: string;
  sessionId?: string;
  requiresReauth?: boolean;
  endpoint?: string;
  trackId?: string;
  file?: string;
  userAgent?: string;
  url?: string;
  timestamp?: string;
  additionalData?: Record<string, any>;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlingService {
  private errorsSubject = new BehaviorSubject<AppError[]>([]);
  private readonly maxErrors = 100;
  private errorCounter = 0;

  errors$ = this.errorsSubject.asObservable();

  /**
   * Handle and log an error with comprehensive context
   */
  handleError(
    error: Error | string,
    type: AppError['type'] = 'system',
    severity: AppError['severity'] = 'medium',
    context?: ErrorContext,
    retryable = false
  ): AppError {
    const appError: AppError = {
      id: this.generateErrorId(),
      type,
      severity,
      message: error instanceof Error ? error.message : error,
      details: error instanceof Error ? {
        stack: this.sanitizeStack(error.stack),
        name: error.name,
        cause: error.cause
      } : null,
      timestamp: new Date(),
      resolved: false,
      retryable,
      userFriendlyMessage: this.generateUserFriendlyMessage(type, error)
    };

    // Add context if provided
    if (context) {
      appError.details = {
        ...appError.details,
        context: this.sanitizeContext(context)
      };
    }

    this.logError(appError);
    this.addToErrorStore(appError);

    // Auto-resolve low severity errors after 30 seconds
    if (severity === 'low') {
      setTimeout(() => this.resolveError(appError.id), 30000);
    }

    return appError;
  }

  /**
   * Handle network-specific errors
   */
  handleNetworkError(
    error: Error,
    endpoint?: string,
    context?: ErrorContext
  ): AppError {
    const networkContext = {
      ...context,
      endpoint,
      online: navigator.onLine,
      connectionType: this.getConnectionType()
    };

    return this.handleError(
      error,
      'network',
      navigator.onLine ? 'medium' : 'high',
      networkContext,
      true // Network errors are usually retryable
    );
  }

  /**
   * Handle authentication errors
   */
  handleAuthError(
    error: Error | string,
    context?: ErrorContext
  ): AppError {
    return this.handleError(
      error,
      'auth',
      'high',
      {
        ...context,
        requiresReauth: true
      },
      false // Auth errors typically require user action
    );
  }

  /**
   * Handle player-specific errors
   */
  handlePlayerError(
    error: Error | string,
    trackId?: string,
    context?: ErrorContext
  ): AppError {
    const playerContext = {
      ...context,
      trackId,
      audioSupport: this.checkAudioSupport()
    };

    return this.handleError(
      error,
      'player',
      'medium',
      playerContext,
      true
    );
  }

  /**
   * Handle UI/component errors
   */
  handleUIError(
    error: Error | string,
    componentName?: string,
    context?: ErrorContext
  ): AppError {
    return this.handleError(
      error,
      'ui',
      'low',
      {
        ...context,
        component: componentName
      },
      false
    );
  }

  /**
   * Resolve an error by ID
   */
  resolveError(errorId: string): void {
    const currentErrors = this.errorsSubject.value;
    const errorIndex = currentErrors.findIndex(e => e.id === errorId);
    
    if (errorIndex !== -1) {
      const updatedErrors = [...currentErrors];
      updatedErrors[errorIndex] = {
        ...updatedErrors[errorIndex],
        resolved: true
      };
      
      this.errorsSubject.next(updatedErrors);
    }
  }

  /**
   * Clear resolved errors
   */
  clearResolvedErrors(): void {
    const currentErrors = this.errorsSubject.value;
    const unresolvedErrors = currentErrors.filter(error => !error.resolved);
    this.errorsSubject.next(unresolvedErrors);
  }

  /**
   * Get errors by type
   */
  getErrorsByType(type: AppError['type']): Observable<AppError[]> {
    return new BehaviorSubject(
      this.errorsSubject.value.filter(error => error.type === type)
    ).asObservable();
  }

  /**
   * Get critical errors
   */
  getCriticalErrors(): Observable<AppError[]> {
    return new BehaviorSubject(
      this.errorsSubject.value.filter(error => 
        error.severity === 'critical' && !error.resolved
      )
    ).asObservable();
  }

  /**
   * Check if there are any unresolved critical errors
   */
  hasCriticalErrors(): boolean {
    return this.errorsSubject.value.some(error => 
      error.severity === 'critical' && !error.resolved
    );
  }

  private generateErrorId(): string {
    return `error_${Date.now()}_${++this.errorCounter}`;
  }

  private sanitizeStack(stack?: string): string | undefined {
    if (!stack) return undefined;
    
    // Remove sensitive file paths and keep only relevant stack trace
    return stack
      .split('\n')
      .slice(0, 10) // Limit stack trace depth
      .map(line => line.replace(/file:\/\/\/.*?\//, ''))
      .join('\n');
  }

  private sanitizeContext(context: ErrorContext): ErrorContext {
    const sanitized = { ...context };
    
    // Remove sensitive data
    if (sanitized.additionalData) {
      const { password, token, key, ...safeData } = sanitized.additionalData;
      sanitized.additionalData = safeData;
    }
    
    return sanitized;
  }

  private generateUserFriendlyMessage(
    type: AppError['type'],
    error: Error | string
  ): string {
    const errorMessage = error instanceof Error ? error.message : error;
    
    switch (type) {
      case 'network':
        if (!navigator.onLine) {
          return 'You appear to be offline. Please check your internet connection.';
        }
        return 'Unable to connect to the server. Please try again in a moment.';
        
      case 'auth':
        return 'Authentication failed. Please sign in again.';
        
      case 'player':
        if (errorMessage.includes('decode')) {
          return 'This audio file cannot be played. Try a different track.';
        }
        if (errorMessage.includes('network')) {
          return 'Having trouble loading the track. Check your connection.';
        }
        return 'Playback error occurred. Please try again.';
        
      case 'ui':
        return 'Something went wrong with the interface. Please refresh the page.';
        
      default:
        return 'An unexpected error occurred. Our team has been notified.';
    }
  }

  private logError(error: AppError): void {
    // In production, this would send to external logging service
    const logLevel = this.getLogLevel(error.severity);
    
    if (typeof console[logLevel] === 'function') {
      console[logLevel](`[${error.type.toUpperCase()}] ${error.message}`, {
        id: error.id,
        timestamp: error.timestamp,
        details: error.details
      });
    }
  }

  private getLogLevel(severity: AppError['severity']): 'log' | 'warn' | 'error' {
    switch (severity) {
      case 'low':
        return 'log';
      case 'medium':
        return 'warn';
      case 'high':
      case 'critical':
        return 'error';
      default:
        return 'log';
    }
  }

  private addToErrorStore(error: AppError): void {
    const currentErrors = this.errorsSubject.value;
    const newErrors = [error, ...currentErrors].slice(0, this.maxErrors);
    this.errorsSubject.next(newErrors);
  }

  private getConnectionType(): string {
    // @ts-ignore - Navigator connection is experimental
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return connection ? connection.effectiveType || 'unknown' : 'unknown';
  }

  private checkAudioSupport(): Record<string, boolean> {
    const audio = document.createElement('audio');
    return {
      mp3: audio.canPlayType('audio/mpeg') !== '',
      wav: audio.canPlayType('audio/wav') !== '',
      ogg: audio.canPlayType('audio/ogg') !== '',
      m4a: audio.canPlayType('audio/mp4') !== ''
    };
  }
}