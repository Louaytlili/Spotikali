import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  currentplan?: number;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    access_token: string;
  };
}

export interface SignupData {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private tokenSubject = new BehaviorSubject<string | null>(null);

  public currentUser$ = this.currentUserSubject.asObservable();
  public token$ = this.tokenSubject.asObservable();

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID) as object;

  constructor() {
    // Load user and token from localStorage on service initialization
    this.loadStoredAuth();
  }

  private loadStoredAuth(): void {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('spotikali_token');
      const user = localStorage.getItem('spotikali_user');

      if (token && user) {
        this.tokenSubject.next(token);
        try {
          this.currentUserSubject.next(JSON.parse(user));
        } catch {
          // ignore parse errors
        }
      }
    }
  }

  signup(signupData: SignupData): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/signup`, signupData)
      .pipe(
        tap((response) => {
          if (response.success) {
            this.setAuthData(response.data.user, response.data.access_token);
          }
        }),
      );
  }

  login(loginData: LoginData): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/login`, loginData)
      .pipe(
        tap((response) => {
          if (response.success) {
            this.setAuthData(response.data.user, response.data.access_token);
          }
        }),
      );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('spotikali_token');
      localStorage.removeItem('spotikali_user');
    }
    this.currentUserSubject.next(null);
    this.tokenSubject.next(null);
  }

  getProfile(): Observable<Record<string, unknown>> {
    return this.http.get<Record<string, unknown>>(`${this.API_URL}/profile`, {
      headers: this.getAuthHeaders(),
    });
  }

  validateToken(): Observable<{ success: boolean; message: string }> {
    const token = this.getToken();
    if (!token) {
      return new Observable((observer) => {
        observer.next({ success: false, message: 'No token found' });
        observer.complete();
      });
    }

    return this.http.post<{ success: boolean; message: string }>(`${this.API_URL}/validate`, { token });
  }

  private setAuthData(user: User, token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('spotikali_token', token);
        localStorage.setItem('spotikali_user', JSON.stringify(user));
      } catch {
        // ignore storage errors
      }
    }
    this.currentUserSubject.next(user);
    this.tokenSubject.next(token);
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token ?? ''}`,
      'Content-Type': 'application/json',
    });
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('spotikali_token');
    }
    return null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && !!this.getCurrentUser();
  }
}
