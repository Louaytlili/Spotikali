import { TestBed } from '@angular/core/testing';
import { ErrorHandlingService, AppError } from './error-handling.service';

describe('ErrorHandlingService', () => {
  let service: ErrorHandlingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorHandlingService);
  });

  afterEach(() => {
    service.clearResolvedErrors();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('handleError', () => {
    it('should create AppError with correct properties', () => {
      const testError = new Error('Test error');
      const result = service.handleError(testError, 'system', 'medium');

      expect(result.id).toBeDefined();
      expect(result.type).toBe('system');
      expect(result.severity).toBe('medium');
      expect(result.message).toBe('Test error');
      expect(result.timestamp).toBeDefined();
      expect(result.resolved).toBe(false);
      expect(result.userFriendlyMessage).toBeDefined();
    });

    it('should handle string errors', () => {
      const result = service.handleError('String error message');
      
      expect(result.message).toBe('String error message');
      expect(result.details).toBeNull();
    });

    it('should sanitize error stack', () => {
      const testError = new Error('Test error with stack');
      testError.stack = 'Error: Test\n    at file:///sensitive/path/file.js:10:5\n    at another location';
      
      const result = service.handleError(testError);
      
      expect(result.details?.stack).not.toContain('file:///sensitive/path');
    });

    it('should auto-resolve low severity errors', (done) => {
      const result = service.handleError('Low severity error', 'ui', 'low');
      
      expect(result.resolved).toBe(false);
      
      // Wait for auto-resolution (mocked with shorter timeout)
      setTimeout(() => {
        service.errors$.subscribe(errors => {
          const error = errors.find(e => e.id === result.id);
          expect(error?.resolved).toBe(true);
          done();
        });
      }, 100);
    }, 200);
  });

  describe('specialized error handlers', () => {
    it('should handle network errors correctly', () => {
      const networkError = new Error('Network request failed');
      const result = service.handleNetworkError(networkError, '/api/test');

      expect(result.type).toBe('network');
      expect(result.retryable).toBe(true);
      expect(result.details?.context?.endpoint).toBe('/api/test');
    });

    it('should handle auth errors correctly', () => {
      const authError = new Error('Unauthorized');
      const result = service.handleAuthError(authError);

      expect(result.type).toBe('auth');
      expect(result.severity).toBe('high');
      expect(result.retryable).toBe(false);
    });

    it('should handle player errors correctly', () => {
      const playerError = new Error('Audio decode failed');
      const result = service.handlePlayerError(playerError, 'track123');

      expect(result.type).toBe('player');
      expect(result.details?.context?.trackId).toBe('track123');
    });

    it('should handle UI errors correctly', () => {
      const uiError = new Error('Component render failed');
      const result = service.handleUIError(uiError, 'TestComponent');

      expect(result.type).toBe('ui');
      expect(result.severity).toBe('low');
      expect(result.details?.context?.component).toBe('TestComponent');
    });
  });

  describe('error management', () => {
    it('should resolve errors by ID', () => {
      const error = service.handleError('Test error');
      
      service.resolveError(error.id);
      
      service.errors$.subscribe(errors => {
        const resolvedError = errors.find(e => e.id === error.id);
        expect(resolvedError?.resolved).toBe(true);
      });
    });

    it('should filter errors by type', (done) => {
      service.handleError('Network error', 'network');
      service.handleError('UI error', 'ui');
      
      service.getErrorsByType('network').subscribe(networkErrors => {
        expect(networkErrors.length).toBe(1);
        expect(networkErrors[0].type).toBe('network');
        done();
      });
    });

    it('should identify critical errors', (done) => {
      service.handleError('Critical system failure', 'system', 'critical');
      service.handleError('Minor UI glitch', 'ui', 'low');
      
      service.getCriticalErrors().subscribe(criticalErrors => {
        expect(criticalErrors.length).toBe(1);
        expect(criticalErrors[0].severity).toBe('critical');
        done();
      });
    });

    it('should report if critical errors exist', () => {
      expect(service.hasCriticalErrors()).toBe(false);
      
      service.handleError('Critical error', 'system', 'critical');
      
      expect(service.hasCriticalErrors()).toBe(true);
    });

    it('should clear resolved errors', () => {
      const error1 = service.handleError('Error 1');
      const error2 = service.handleError('Error 2');
      
      service.resolveError(error1.id);
      service.clearResolvedErrors();
      
      service.errors$.subscribe(errors => {
        expect(errors.length).toBe(1);
        expect(errors[0].id).toBe(error2.id);
      });
    });
  });

  describe('user-friendly messages', () => {
    it('should generate appropriate network error messages', () => {
      // Mock offline state
      Object.defineProperty(navigator, 'onLine', {
        writable: true,
        value: false
      });
      
      const result = service.handleNetworkError(new Error('Connection failed'));
      expect(result.userFriendlyMessage).toContain('offline');
      
      // Reset online state
      Object.defineProperty(navigator, 'onLine', {
        writable: true,
        value: true
      });
    });

    it('should generate appropriate auth error messages', () => {
      const result = service.handleAuthError('Token expired');
      expect(result.userFriendlyMessage).toContain('sign in again');
    });

    it('should generate appropriate player error messages', () => {
      const decodeError = service.handlePlayerError('Audio decode failed');
      expect(decodeError.userFriendlyMessage).toContain('cannot be played');
      
      const networkError = service.handlePlayerError('Network timeout during playback');
      expect(networkError.userFriendlyMessage).toContain('connection');
    });
  });

  describe('error limits and cleanup', () => {
    it('should limit the number of stored errors', () => {
      // Generate more than maxErrors (100)
      for (let i = 0; i < 105; i++) {
        service.handleError(`Error ${i}`);
      }
      
      service.errors$.subscribe(errors => {
        expect(errors.length).toBeLessThanOrEqual(100);
      });
    });
  });
});