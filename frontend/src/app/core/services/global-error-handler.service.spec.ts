import { TestBed } from '@angular/core/testing';
import { NgZone } from '@angular/core';
import { GlobalErrorHandler } from './global-error-handler.service';
import { ErrorHandlingService } from './error-handling.service';

describe('GlobalErrorHandler', () => {
  let errorHandler: GlobalErrorHandler;
  let errorHandlingService: jasmine.SpyObj<ErrorHandlingService>;
  let ngZone: jasmine.SpyObj<NgZone>;

  beforeEach(() => {
    const errorHandlingSpy = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
    const ngZoneSpy = jasmine.createSpyObj('NgZone', ['runOutsideAngular']);

    TestBed.configureTestingModule({
      providers: [
        GlobalErrorHandler,
        { provide: ErrorHandlingService, useValue: errorHandlingSpy },
        { provide: NgZone, useValue: ngZoneSpy }
      ]
    });

    errorHandler = TestBed.inject(GlobalErrorHandler);
    errorHandlingService = TestBed.inject(ErrorHandlingService) as jasmine.SpyObj<ErrorHandlingService>;
    ngZone = TestBed.inject(NgZone) as jasmine.SpyObj<NgZone>;

    // Mock runOutsideAngular to execute callback immediately
    ngZone.runOutsideAngular.and.callFake((fn: Function) => fn());
  });

  it('should be created', () => {
    expect(errorHandler).toBeTruthy();
  });

  describe('handleError', () => {
    it('should run error processing outside Angular zone', () => {
      const testError = new Error('Test error');
      
      errorHandler.handleError(testError);
      
      expect(ngZone.runOutsideAngular).toHaveBeenCalled();
    });

    it('should handle simple Error objects', () => {
      const testError = new Error('Simple error');
      
      errorHandler.handleError(testError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        testError,
        'system',
        'medium',
        jasmine.any(Object)
      );
    });

    it('should handle wrapped Angular errors', () => {
      const originalError = new Error('Original error');
      const wrappedError = { rejection: originalError };
      
      errorHandler.handleError(wrappedError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        originalError,
        jasmine.any(String),
        jasmine.any(String),
        jasmine.any(Object)
      );
    });

    it('should handle promise rejections', () => {
      const rejection = new Error('Promise rejected');
      const promiseError = { promise: Promise.reject(), reason: rejection };
      
      errorHandler.handleError(promiseError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        rejection,
        jasmine.any(String),
        jasmine.any(String),
        jasmine.any(Object)
      );
    });

    it('should handle HTTP errors', () => {
      const httpError = new Error('HTTP Error');
      const wrappedHttpError = { error: httpError };
      
      errorHandler.handleError(wrappedHttpError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        httpError,
        'network',
        jasmine.any(String),
        jasmine.any(Object)
      );
    });

    it('should convert string errors to Error objects', () => {
      const stringError = 'String error message';
      
      errorHandler.handleError(stringError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        jasmine.any(Error),
        jasmine.any(String),
        jasmine.any(String),
        jasmine.any(Object)
      );
    });
  });

  describe('error type determination', () => {
    it('should identify network errors', () => {
      const networkError = new Error('Network request failed');
      
      errorHandler.handleError(networkError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        networkError,
        'network',
        jasmine.any(String),
        jasmine.any(Object)
      );
    });

    it('should identify authentication errors', () => {
      const authError = new Error('Unauthorized access');
      
      errorHandler.handleError(authError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        authError,
        'auth',
        jasmine.any(String),
        jasmine.any(Object)
      );
    });

    it('should identify player errors', () => {
      const playerError = new Error('Audio playback failed');
      
      errorHandler.handleError(playerError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        playerError,
        'player',
        jasmine.any(String),
        jasmine.any(Object)
      );
    });

    it('should identify UI errors from stack trace', () => {
      const uiError = new Error('Template error');
      uiError.stack = 'Error: Template error\n    at TestComponent.ngOnInit\n    at component.ts:45:12';
      
      errorHandler.handleError(uiError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        uiError,
        'ui',
        jasmine.any(String),
        jasmine.any(Object)
      );
    });

    it('should default to system errors for unknown types', () => {
      const unknownError = new Error('Unknown error type');
      
      errorHandler.handleError(unknownError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        unknownError,
        'system',
        jasmine.any(String),
        jasmine.any(Object)
      );
    });
  });

  describe('severity determination', () => {
    it('should identify critical errors', () => {
      const criticalError = new Error('Loading chunk failed');
      
      errorHandler.handleError(criticalError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        criticalError,
        jasmine.any(String),
        'critical',
        jasmine.any(Object)
      );
    });

    it('should identify high priority errors', () => {
      const highPriorityError = new Error('Unauthorized');
      
      errorHandler.handleError(highPriorityError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        highPriorityError,
        jasmine.any(String),
        'high',
        jasmine.any(Object)
      );
    });

    it('should identify low priority errors', () => {
      const lowPriorityError = new Error('ExpressionChangedAfterItHasBeenCheckedError');
      
      errorHandler.handleError(lowPriorityError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        lowPriorityError,
        jasmine.any(String),
        'low',
        jasmine.any(Object)
      );
    });

    it('should default to medium severity', () => {
      const mediumError = new Error('Regular error');
      
      errorHandler.handleError(mediumError);
      
      expect(errorHandlingService.handleError).toHaveBeenCalledWith(
        mediumError,
        jasmine.any(String),
        'medium',
        jasmine.any(Object)
      );
    });
  });

  describe('context extraction', () => {
    it('should extract component name from stack trace', () => {
      const componentError = new Error('Component error');
      componentError.stack = 'Error: Component error\n    at PlayerComponent.play\n    at player.component.ts:123:45';
      
      errorHandler.handleError(componentError);
      
      const callArgs = errorHandlingService.handleError.calls.mostRecent().args;
      const context = callArgs[3];
      
      expect(context?.component).toBe('PlayerComponent');
    });

    it('should extract file information from stack trace', () => {
      const fileError = new Error('File error');
      fileError.stack = 'Error: File error\n    at function (http://localhost:4200/main.js:123:45)';
      
      errorHandler.handleError(fileError);
      
      const callArgs = errorHandlingService.handleError.calls.mostRecent().args;
      const context = callArgs[3];
      
      expect(context?.file).toBe('main.js');
    });

    it('should include browser context information', () => {
      const browserError = new Error('Browser error');
      
      errorHandler.handleError(browserError);
      
      const callArgs = errorHandlingService.handleError.calls.mostRecent().args;
      const context = callArgs[3];
      
      expect(context?.userAgent).toBeDefined();
      expect(context?.url).toBeDefined();
      expect(context?.timestamp).toBeDefined();
    });
  });
});