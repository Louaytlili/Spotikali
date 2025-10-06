import { Injectable } from '@angular/core';

interface LogLevel {
  ERROR: 'error';
  WARN: 'warn';
  INFO: 'info';
  DEBUG: 'debug';
}

@Injectable({
  providedIn: 'root'
})
export class SecureLoggerService {
  private readonly isProduction = this.getEnvironment() === 'production';
  private readonly allowedLevels: Set<string> = new Set(
    this.isProduction ? ['error'] : ['error', 'warn', 'info', 'debug']
  );

  private getEnvironment(): string {
    // Check multiple ways to determine environment
    if (typeof window !== 'undefined') {
      // @ts-ignore
      return window['environment'] || 'development';
    }
    return 'development';
  }

  /**
   * SECURITY: Sanitize sensitive data before logging
   */
  private sanitizeData(data: any): any {
    if (typeof data !== 'object' || data === null) {
      return data;
    }

    const sensitiveKeys = [
      'password', 'token', 'apiKey', 'secret', 'auth',
      'authorization', 'cookie', 'session', 'jwt'
    ];

    const sanitized = { ...data };
    
    for (const key of Object.keys(sanitized)) {
      const lowerKey = key.toLowerCase();
      if (sensitiveKeys.some(sensitive => lowerKey.includes(sensitive))) {
        sanitized[key] = '[REDACTED]';
      } else if (typeof sanitized[key] === 'object') {
        sanitized[key] = this.sanitizeData(sanitized[key]);
      }
    }

    return sanitized;
  }

  private log(level: string, message: string, data?: any): void {
    if (!this.allowedLevels.has(level)) {
      return;
    }

    const timestamp = new Date().toISOString();
    const sanitizedData = data ? this.sanitizeData(data) : undefined;
    
    const logEntry = {
      timestamp,
      level: level.toUpperCase(),
      message,
      ...(sanitizedData && { data: sanitizedData })
    };

    // In production, send to logging service instead of console
    if (this.isProduction) {
      this.sendToLoggingService(logEntry);
    } else {
      // Development logging
      switch (level) {
        case 'error':
          console.error(`[${timestamp}] ERROR:`, message, sanitizedData || '');
          break;
        case 'warn':
          console.warn(`[${timestamp}] WARN:`, message, sanitizedData || '');
          break;
        case 'info':
          console.info(`[${timestamp}] INFO:`, message, sanitizedData || '');
          break;
        case 'debug':
          console.debug(`[${timestamp}] DEBUG:`, message, sanitizedData || '');
          break;
      }
    }
  }

  private sendToLoggingService(logEntry: any): void {
    // In a real app, send to your logging service (e.g., Sentry, LogRocket)
    // For now, we'll just suppress production logs
    if (logEntry.level === 'ERROR') {
      // Only errors should be visible in production
      console.error('Application Error:', logEntry.message);
    }
  }

  error(message: string, data?: any): void {
    this.log('error', message, data);
  }

  warn(message: string, data?: any): void {
    this.log('warn', message, data);
  }

  info(message: string, data?: any): void {
    this.log('info', message, data);
  }

  debug(message: string, data?: any): void {
    this.log('debug', message, data);
  }

  /**
   * Performance logging with timing
   */
  time(label: string): void {
    if (!this.isProduction) {
      console.time(`[PERF] ${label}`);
    }
  }

  timeEnd(label: string): void {
    if (!this.isProduction) {
      console.timeEnd(`[PERF] ${label}`);
    }
  }
}