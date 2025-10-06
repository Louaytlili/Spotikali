import { ErrorHandler, Injectable, NgZone } from '@angular/core';
import { ErrorHandlingService } from './error-handling.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(
    private errorHandling: ErrorHandlingService,
    private zone: NgZone
  ) {}

  handleError(error: any): void {
    // Run error handling outside Angular zone to prevent change detection loops
    this.zone.runOutsideAngular(() => {
      this.processError(error);
    });
  }

  private processError(error: any): void {
    // Extract original error if wrapped
    const originalError = this.extractOriginalError(error);
    
    // Determine error type and context
    const errorType = this.determineErrorType(originalError);
    const severity = this.determineSeverity(originalError);
    const context = this.extractContext(originalError);

    // Handle the error through our service
    this.errorHandling.handleError(
      originalError,
      errorType,
      severity,
      context
    );

    // In development, also log to console for debugging
    if (!this.isProduction()) {
      console.error('Global Error Handler:', originalError);
    }
  }

  private extractOriginalError(error: any): Error {
    // Handle Angular error wrapper
    if (error?.rejection) {
      return error.rejection;
    }

    // Handle promise rejection
    if (error?.promise) {
      return error.reason || new Error('Promise rejection');
    }

    // Handle HTTP errors
    if (error?.error) {
      return error.error;
    }

    // Return as-is if already an Error
    if (error instanceof Error) {
      return error;
    }

    // Convert string or other types to Error
    return new Error(String(error));
  }

  private determineErrorType(error: Error): 'network' | 'auth' | 'player' | 'ui' | 'system' {
    const message = error.message.toLowerCase();
    const stack = error.stack?.toLowerCase() || '';

    // Network errors
    if (message.includes('fetch') || 
        message.includes('network') || 
        message.includes('connection') ||
        message.includes('timeout')) {
      return 'network';
    }

    // Authentication errors
    if (message.includes('auth') || 
        message.includes('unauthorized') || 
        message.includes('forbidden') ||
        message.includes('token')) {
      return 'auth';
    }

    // Audio/Player errors
    if (message.includes('audio') || 
        message.includes('play') || 
        message.includes('decode') ||
        stack.includes('audio') ||
        stack.includes('player')) {
      return 'player';
    }

    // UI/Component errors
    if (stack.includes('component') || 
        stack.includes('template') ||
        message.includes('expressionchangedafterithasbeencheckederror')) {
      return 'ui';
    }

    return 'system';
  }

  private determineSeverity(error: Error): 'low' | 'medium' | 'high' | 'critical' {
    const message = error.message.toLowerCase();

    // Critical errors that break core functionality
    if (message.includes('chunk') || 
        message.includes('loading chunk') ||
        message.includes('script error') ||
        message.includes('out of memory')) {
      return 'critical';
    }

    // High priority errors
    if (message.includes('unauthorized') || 
        message.includes('forbidden') ||
        message.includes('network error')) {
      return 'high';
    }

    // Low priority errors (usually UI glitches)
    if (message.includes('expressionchangedafterithasbeencheckederror') ||
        message.includes('change detection')) {
      return 'low';
    }

    return 'medium';
  }

  private extractContext(error: Error): any {
    const context: any = {};

    // Try to extract component name from stack
    const stack = error.stack || '';
    const componentMatch = stack.match(/(\w+Component)/);
    if (componentMatch) {
      context.component = componentMatch[1];
    }

    // Extract file information
    const fileMatch = stack.match(/at.*\/([\w.-]+\.\w+):\d+:\d+/);
    if (fileMatch) {
      context.file = fileMatch[1];
    }

    // Add browser info
    context.userAgent = navigator.userAgent;
    context.url = window.location.href;
    context.timestamp = new Date().toISOString();

    return context;
  }

  private isProduction(): boolean {
    return typeof window !== 'undefined' && 
           window.location.hostname !== 'localhost' &&
           !window.location.hostname.includes('127.0.0.1');
  }
}