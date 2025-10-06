import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'spotikali_theme';
  private readonly bgKey = 'spotikali_bg_pref';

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
  // apply background preference if present
  const bg = localStorage.getItem(this.bgKey) || 'video';
  this.applyBg(bg as 'video' | 'poster');
  }

  toggle() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    this.apply(next, { transition: true });
    try {
      localStorage.setItem(this.storageKey, next);
    } catch (e) {
      // ignore storage errors (e.g., private mode)
      console.debug('Could not persist theme selection', e);
    }
  }

  apply(theme: 'dark' | 'light' | string, opts: { transition?: boolean } = {}) {
    if (typeof document === 'undefined') return;
    const el = document.documentElement;
    if (opts.transition) {
      // add class to enable transitions, then remove shortly after
      el.classList.add('theme-transition');
      // small timeout to allow the class to take effect during attribute change
      setTimeout(() => el.classList.remove('theme-transition'), 420);
    }
    el.setAttribute('data-theme', theme);
  }

  /** Apply background preference. 'video' shows video, 'poster' shows poster image */
  applyBg(bg: 'video' | 'poster') {
    if (typeof document === 'undefined') return;
    const wrap = document.querySelector('.bg-wrap');
    if (!wrap) return;
    if (bg === 'poster') {
      wrap.setAttribute('aria-bg', 'poster');
    } else {
      wrap.removeAttribute('aria-bg');
    }
  }

  toggleBg() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const current = localStorage.getItem(this.bgKey) || 'video';
    const next = current === 'video' ? 'poster' : 'video';
    try { localStorage.setItem(this.bgKey, next); } catch (e) { /* ignore */ }
    this.applyBg(next as 'video' | 'poster');
  }

  get current() { return (typeof document !== 'undefined') ? document.documentElement.getAttribute('data-theme') || 'dark' : 'dark'; }
}
