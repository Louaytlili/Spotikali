import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [CommonModule],
  template: `
  <header [class.shrink]="isShrunk" class="app-header fade-in-up">
    <div class="max-w-[1400px] mx-auto px-6 h-16 flex items-center gap-4">
      <!-- Brand -->
      <div class="brand-wordmark neon-text" aria-hidden="true">Spotikali</div>

      <!-- compact placeholder for center space -->
      <div class="flex-1"></div>

      <!-- Theme toggle -->
      <button id="theme-toggle" (click)="toggleTheme()" aria-label="Toggle theme" title="Toggle theme"></button>
    </div>
  </header>
  `,
  styles: [
    `.header-root{transition:transform .24s ease, padding .24s ease, background .24s ease}`,
    `.header-root.shrink{transform:scale(.995);padding-top:6px;padding-bottom:6px}`
  ]
})
  export class HeaderComponent {
    isShrunk = false;
    private theme = inject(ThemeService);

    @HostListener('window:scroll', []) onWindowScroll(){ this.isShrunk = window.scrollY > 20; }

    toggleTheme(){ this.theme.toggle(); }
  }
