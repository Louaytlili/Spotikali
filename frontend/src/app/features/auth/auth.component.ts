import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-page">
      <div class="auth-container glowing-border">
        <div class="glowing-border-content auth-form">
          <h2 class="auth-title">
            {{ isLoginMode ? 'Welcome Back' : 'Create Account' }}
          </h2>

          <!-- Name fields for signup only -->
          <div *ngIf="!isLoginMode" class="name-row">
            <div class="form-group half-width">
              <label for="firstName">First Name:</label>
              <input
                type="text"
                id="firstName"
                [(ngModel)]="firstName"
                class="form-input compact"
                placeholder="First name"
              />
            </div>
            <div class="form-group half-width">
              <label for="lastName">Last Name:</label>
              <input
                type="text"
                id="lastName"
                [(ngModel)]="lastName"
                class="form-input compact"
                placeholder="Last name"
              />
            </div>
          </div>

          <!-- Email field -->
          <div class="form-group">
            <label for="email">Email:</label>
            <input
              type="email"
              id="email"
              [(ngModel)]="email"
              class="form-input compact"
              placeholder="Enter your email"
            />
          </div>

          <!-- Password field -->
          <div class="form-group">
            <label for="password">Password:</label>
            <input
              type="password"
              id="password"
              [(ngModel)]="password"
              (input)="checkPasswordStrength()"
              class="form-input compact"
              placeholder="{{
                isLoginMode ? 'Enter your password' : 'Create a password'
              }}"
            />
            <!-- Password strength indicator for signup only -->
            <div *ngIf="!isLoginMode" class="password-strength">
              <div class="strength-bar">
                <div
                  class="strength-fill"
                  [style.width.%]="passwordStrength.percentage"
                  [ngClass]="passwordStrength.class"
                ></div>
              </div>
              <span class="strength-text" [ngClass]="passwordStrength.class">
                {{ passwordStrength.text }}
              </span>
            </div>
          </div>

          <!-- Confirm password field for signup only -->
          <div *ngIf="!isLoginMode" class="form-group">
            <label for="confirmPassword">Repeat Password:</label>
            <input
              type="password"
              id="confirmPassword"
              [(ngModel)]="confirmPassword"
              class="form-input compact"
              placeholder="Repeat your password"
            />
            <div
              *ngIf="confirmPassword && password !== confirmPassword"
              class="password-mismatch"
            >
              Passwords don't match
            </div>
          </div>

          <!-- Error message -->
          <div *ngIf="errorMessage" class="error-message">
            {{ errorMessage }}
          </div>

          <!-- Success message -->
          <div *ngIf="successMessage" class="success-message">
            {{ successMessage }}
          </div>

          <!-- Submit button -->
          <button
            class="auth-button"
            [disabled]="!isFormValid() || isLoading"
            (click)="onSubmit()"
          >
            <span *ngIf="isLoading" class="loading-spinner"></span>
            {{
              isLoading
                ? 'Please wait...'
                : isLoginMode
                  ? 'Sign In'
                  : 'Create Account'
            }}
          </button>

          <!-- Google button for login only -->
          <button *ngIf="isLoginMode" class="google-button">
            <img src="/assets/google.png" alt="Google" class="google-icon" />
            Login with Google
          </button>

          <!-- Mode toggle links at bottom -->
          <p *ngIf="isLoginMode" class="auth-link">
            Don't have an account?
            <a href="#" (click)="toggleMode($event)">Sign up</a>
          </p>
          <p *ngIf="!isLoginMode" class="auth-link">
            Already have an account?
            <a href="#" (click)="toggleMode($event)">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class AuthComponent {
  isLoginMode = true;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  // Form fields
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';

  passwordStrength = {
    percentage: 0,
    text: 'Enter a password',
    class: 'weak',
  };

  private authService = inject(AuthService);
  private router = inject(Router);

  toggleMode(event: Event) {
    event.preventDefault();
    this.isLoginMode = !this.isLoginMode;
    this.resetForm();
  }

  resetForm() {
    this.firstName = '';
    this.lastName = '';
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
    this.errorMessage = '';
    this.successMessage = '';
    this.passwordStrength = {
      percentage: 0,
      text: 'Enter a password',
      class: 'weak',
    };
  }

  onSubmit() {
    if (!this.isFormValid() || this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isLoginMode) {
      this.login();
    } else {
      this.signup();
    }
  }

  private login() {
    const loginData = {
      email: this.email,
      password: this.password,
    };

    this.authService.login(loginData).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.successMessage = 'Login successful! Redirecting...';
          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 1500);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || 'Login failed. Please try again.';
      },
    });
  }

  private signup() {
    const signupData = {
      firstname: this.firstName,
      lastname: this.lastName,
      email: this.email,
      password: this.password,
    };

    this.authService.signup(signupData).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.successMessage = 'Account created successfully! Redirecting...';
          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 1500);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || 'Signup failed. Please try again.';
      },
    });
  }

  checkPasswordStrength() {
    if (!this.password || this.isLoginMode) {
      this.passwordStrength = {
        percentage: 0,
        text: 'Enter a password',
        class: 'weak',
      };
      return;
    }

    let score = 0;

    // Length check
    if (this.password.length >= 8) score += 25;

    // Uppercase check
    if (/[A-Z]/.test(this.password)) score += 25;

    // Number check
    if (/\d/.test(this.password)) score += 25;

    // Symbol check
    if (/[!@#$%^&*(),.?":{}|<>]/.test(this.password)) score += 25;

    // Determine strength
    if (score <= 25) {
      this.passwordStrength = {
        percentage: score,
        text: 'Weak',
        class: 'weak',
      };
    } else if (score <= 50) {
      this.passwordStrength = {
        percentage: score,
        text: 'Fair',
        class: 'fair',
      };
    } else if (score <= 75) {
      this.passwordStrength = {
        percentage: score,
        text: 'Good',
        class: 'good',
      };
    } else {
      this.passwordStrength = {
        percentage: score,
        text: 'Strong',
        class: 'strong',
      };
    }
  }

  isFormValid(): boolean {
    if (this.isLoginMode) {
      return this.email.includes('@') && this.password.length > 0;
    } else {
      return (
        this.firstName.length > 0 &&
        this.lastName.length > 0 &&
        this.email.includes('@') &&
        this.password.length >= 8 &&
        this.password === this.confirmPassword
      );
    }
  }
}
