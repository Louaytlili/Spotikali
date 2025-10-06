import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="app-header" role="banner">
      <div class="left">
        <button class="brand-btn" aria-label="Open Home">
          <img src="/assets/icons/home.svg" alt="logo" class="brand-logo" />
          <span class="brand-wordmark">Spotikali</span>
        </button>
      </div>

      <div class="center">
        <div class="search-wrap" role="search">
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79L20 21.5 21.5 20l-6-6z"/></svg>
          <input class="search-input" placeholder="Search artists, songs, playlists" aria-label="Search" />
        </div>
      </div>

      <div class="right">
        <div class="controls">
          <button class="icon-btn theme" role="switch" aria-label="Toggle theme" [attr.aria-checked]="isLight()" (click)="toggleTheme()" (keydown)="onThemeKey($event)">
            <span class="moon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path></svg>
            </span>
            <span class="sun" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.8 1.8-1.8zM1 13h3v-2H1v2zm10 8h2v-3h-2v3zm7.03-2.03l1.8 1.79 1.79-1.79-1.79-1.8-1.8 1.8zM20 11v2h3v-2h-3zM12 6a6 6 0 100 12 6 6 0 000-12z"/></svg>
            </span>
          </button>
          <button class="icon-btn" aria-label="Toggle background" (click)="toggleBg()" [attr.aria-pressed]="isPoster()" title="Toggle background">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 19V5a1 1 0 00-1-1H5a1 1 0 00-1 1v14h17zM7 8a2 2 0 110-4 2 2 0 010 4zM5 20h14l-4-5-3 4-3-3-4 4z"/></svg>
          </button>
          <button class="icon-btn" aria-label="Toggle blobs" (click)="toggleBlobs()" [attr.aria-pressed]="!hasNoBlobs()" title="Toggle decorative blobs">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a4 4 0 100 8 4 4 0 000-8zm6 6a3 3 0 100 6 3 3 0 000-6zM4 13a3 3 0 100 6 3 3 0 000-6z"/></svg>
          </button>
        </div>

        <div class="header-user" aria-label="User">
          <button class="user-btn" aria-haspopup="true" aria-label="Open user menu">
            <img src="/assets/profile.png" alt="NeoSynth avatar" class="header-avatar" />
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host { display:block; }
    .app-header { display:flex; align-items:center; gap:18px; justify-content:space-between; padding:12px 18px; background: linear-gradient(180deg, rgba(20,20,20,0.38), rgba(12,12,12,0.24)); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(255,255,255,0.03); box-shadow: 0 6px 24px rgba(0,0,0,0.45); }
    .left { display:flex; align-items:center; }
    .brand-btn { display:flex; align-items:center; gap:10px; background:transparent; border:0; padding:6px; cursor:pointer; color:var(--text-primary, #fff); }
    .brand-logo { width:40px; height:40px; filter: drop-shadow(0 6px 12px rgba(58,138,255,0.06)); }
    .brand-wordmark { font-family: var(--font-display); font-weight:800; font-size:1.05rem; letter-spacing:0.4px; color:var(--text-primary, #fff); }

    .center { flex:1; display:flex; justify-content:center; }
    .search-wrap { display:flex; align-items:center; gap:8px; width:min(720px, 60%); background: rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.03); padding:6px 10px; border-radius:999px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.01); }
    .search-icon { color:rgba(255,255,255,0.35); }
    .search-input { background:transparent; border:0; outline:0; color:var(--text-primary); width:100%; font-size:14px; }
    .search-input::placeholder { color:rgba(255,255,255,0.36); }

    .right { display:flex; align-items:center; gap:12px; }
    .controls { display:flex; gap:8px; align-items:center; }
    .icon-btn { background:transparent; border:0; padding:8px; border-radius:10px; cursor:pointer; color:rgba(255,255,255,0.72); font-size:16px; }
    .icon-btn:hover { background:linear-gradient(90deg, rgba(255,255,255,0.02), transparent); color:var(--text-primary); }
    .icon-btn.theme { display:inline-grid; place-items:center; width:44px; height:34px; position:relative; }
    .icon-btn.theme .moon, .icon-btn.theme .sun { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); transition: opacity 260ms var(--anim-medium, cubic-bezier(.2,.9,.2,1)), transform 260ms var(--anim-medium, cubic-bezier(.2,.9,.2,1)); will-change: opacity, transform; }
    .icon-btn.theme[aria-checked="true"] .sun { opacity:1; transform: translate(-50%,-50%) scale(1); }
    .icon-btn.theme[aria-checked="true"] .moon { opacity:0; transform: translate(-50%,-60%) scale(.85); }
    .icon-btn.theme[aria-checked="false"] .moon { opacity:1; transform: translate(-50%,-50%) scale(1); }
    .icon-btn.theme[aria-checked="false"] .sun { opacity:0; transform: translate(-50%,-40%) scale(.85); }
    .icon-btn.theme:focus { outline:2px solid rgba(58,138,255,0.12); outline-offset:2px; }

    .header-user { display:flex; align-items:center; }
    .user-btn { background:transparent; border:0; padding:4px; border-radius:6px; }
    .header-avatar { width:40px; height:40px; border-radius:999px; border:1px solid rgba(255,255,255,0.06); box-shadow: 0 6px 18px rgba(0,0,0,0.6); }

    /* Responsive: hide center search on small screens */
    @media (max-width: 720px) {
      .center { display:none; }
      .brand-wordmark { display:none; }
    }
  `]
})
export class HeaderComponent {
  private theme = inject(ThemeService);
  toggleBlobs() {
    try {
      const root = document.documentElement;
  if (root.classList.contains('no-blobs')) root.classList.remove('no-blobs');
  else root.classList.add('no-blobs');
    } catch (e) { /* ignore in SSR */ }
  }

  toggleTheme() { try { this.theme.toggle(); } catch(e) {} }
  isLight() { try { return this.theme.current === 'light'; } catch(e) { return false; } }
  isPoster() { try { return localStorage.getItem('spotikali_bg_pref') === 'poster'; } catch { return false; } }
  hasNoBlobs() { try { return document.documentElement.classList.contains('no-blobs'); } catch { return false; } }
  onThemeKey(e: KeyboardEvent) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.toggleTheme(); } }
  toggleBg() { try { this.theme.toggleBg(); } catch(e){} }
}
