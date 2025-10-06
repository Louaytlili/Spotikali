import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeToggleService {
  private readonly THEME_KEY = 'spotikali-theme';
  
  // Default to dark theme (Spotify style)
  private _theme = signal<Theme>(this.getStoredTheme() || 'dark');
  
  readonly theme = this._theme.asReadonly();
  readonly isDark = () => this._theme() === 'dark';
  readonly isLight = () => this._theme() === 'light';

  constructor() {
    // Apply theme on initialization and changes
    effect(() => {
      this.applyTheme(this._theme());
    });
  }

  toggleTheme(): void {
    const newTheme: Theme = this._theme() === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  }

  setTheme(theme: Theme): void {
    this._theme.set(theme);
    this.storeTheme(theme);
  }

  private getStoredTheme(): Theme | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(this.THEME_KEY) as Theme;
    }
    return null;
  }

  private storeTheme(theme: Theme): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.THEME_KEY, theme);
    }
  }

  private applyTheme(theme: Theme): void {
    if (typeof document !== 'undefined') {
      const html = document.documentElement;
      
      // Remove previous theme classes
      html.classList.remove('dark', 'light');
      
      // Add current theme class
      html.classList.add(theme);
      
      // Set data attribute for CSS usage
      html.setAttribute('data-theme', theme);
    }
  }
}
