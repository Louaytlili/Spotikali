import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'spotikali_theme';

  constructor() {
    // Only initialize in a browser environment
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      this.init();
    }
  }

  init() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const saved = localStorage.getItem(this.storageKey) || 'dark';
    this.apply(saved);
  }

  toggle() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    this.apply(next);
    try {
      localStorage.setItem(this.storageKey, next);
    } catch (e) {
      // ignore storage errors (e.g., private mode)
      console.debug('Could not persist theme selection', e);
    }
  }

  apply(theme: 'dark' | 'light' | string) {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', theme);
  }
}
