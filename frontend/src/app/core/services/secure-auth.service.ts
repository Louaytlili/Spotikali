import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscriptionTier: 'free' | 'premium';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SecureAuthService {
  private readonly STORAGE_KEY = 'spotikali_auth';
  private readonly authStateSubject = new BehaviorSubject<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true
  });

  public readonly authState$ = this.authStateSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.loadStoredAuth();
    }
    this.authStateSubject.next({
      ...this.authStateSubject.value,
      isLoading: false
    });
  }

  /**
   * SECURITY: Encrypt sensitive data before storing
   */
  private encrypt(data: string): string {
    // Simple XOR encryption (replace with proper encryption in production)
    const key = 'spotikali_key_2025';
    let encrypted = '';
    for (let i = 0; i < data.length; i++) {
      encrypted += String.fromCharCode(data.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(encrypted);
  }

  private decrypt(encrypted: string): string {
    try {
      const decoded = atob(encrypted);
      const key = 'spotikali_key_2025';
      let decrypted = '';
      for (let i = 0; i < decoded.length; i++) {
        decrypted += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
      }
      return decrypted;
    } catch {
      return '';
    }
  }

  private loadStoredAuth(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const decrypted = this.decrypt(stored);
        const authData = JSON.parse(decrypted);
        
        // Validate token expiry
        if (this.isTokenValid(authData.token)) {
          this.authStateSubject.next({
            user: authData.user,
            token: authData.token,
            isAuthenticated: true,
            isLoading: false
          });
        } else {
          this.clearAuth();
        }
      }
    } catch (error) {
      console.warn('Failed to load stored auth - clearing invalid data');
      this.clearAuth();
    }
  }

  private isTokenValid(token: string): boolean {
    if (!token) return false;
    
    try {
      // JWT token validation (simplified)
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp * 1000;
      return Date.now() < expiry;
    } catch {
      return false;
    }
  }

  private secureStore(user: User, token: string): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const authData = { user, token, timestamp: Date.now() };
    const encrypted = this.encrypt(JSON.stringify(authData));
    localStorage.setItem(this.STORAGE_KEY, encrypted);
  }

  private clearAuth(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.STORAGE_KEY);
    }
    
    this.authStateSubject.next({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false
    });
  }

  /**
   * SECURITY: Sanitize and validate login inputs
   */
  async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
    // Input validation
    if (!this.isValidEmail(email)) {
      return { success: false, error: 'Invalid email format' };
    }

    if (password.length < 8) {
      return { success: false, error: 'Password must be at least 8 characters' };
    }

    try {
      this.authStateSubject.next({ ...this.authStateSubject.value, isLoading: true });

      // Simulate API call (replace with actual implementation)
      const response = await this.simulateLoginAPI(email, password);
      
      if (response.success && response.user && response.token) {
        this.secureStore(response.user, response.token);
        this.authStateSubject.next({
          user: response.user,
          token: response.token,
          isAuthenticated: true,
          isLoading: false
        });
        return { success: true };
      } else {
        this.authStateSubject.next({ ...this.authStateSubject.value, isLoading: false });
        return { success: false, error: response.error || 'Login failed' };
      }
    } catch (error) {
      this.authStateSubject.next({ ...this.authStateSubject.value, isLoading: false });
      return { success: false, error: 'Network error - please try again' };
    }
  }

  logout(): void {
    this.clearAuth();
    // Optional: Invalidate token on server
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private async simulateLoginAPI(email: string, password: string): Promise<any> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful login
    if (email === 'demo@spotikali.com' && password === 'password123') {
      return {
        success: true,
        user: {
          id: 'user_123',
          email,
          name: 'Demo User',
          avatar: '/assets/profile.png',
          subscriptionTier: 'free' as const
        },
        token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyXzEyMyIsImVtYWlsIjoiZGVtb0BzcG90aWthbGkuY29tIiwiZXhwIjoxNzYwMzQ4ODAwfQ.mock_signature'
      };
    }
    
    return { success: false, error: 'Invalid credentials' };
  }

  getCurrentUser(): User | null {
    return this.authStateSubject.value.user;
  }

  getToken(): string | null {
    return this.authStateSubject.value.token;
  }

  isAuthenticated(): boolean {
    return this.authStateSubject.value.isAuthenticated;
  }
}