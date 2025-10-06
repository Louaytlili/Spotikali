import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeToggleService } from '../../../core/services/theme-toggle.service';

@Component({
  standalone: true,
  selector: 'app-theme-toggle',
  imports: [CommonModule],
  template: `
    <button 
      (click)="toggleTheme()"
      class="theme-toggle-btn relative p-3 rounded-xl transition-all duration-500 ease-out
             bg-white/10 dark:bg-white/10 hover:bg-white/20 dark:hover:bg-white/20
             light:bg-gray-900/10 light:hover:bg-gray-900/20
             border border-white/20 dark:border-white/20 light:border-gray-900/20
             backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-green-500/20
             focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50
             transform hover:scale-110 active:scale-95
             group overflow-hidden"
      [attr.aria-label]="themeService.isDark() ? 'Switch to light mode' : 'Switch to dark mode'"
      title="Toggle theme">
      
      <!-- Background glow effect -->
      <div class="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <!-- Sun Icon (Show when in dark mode) -->
      <svg 
        *ngIf="themeService.isDark()" 
        class="w-6 h-6 text-yellow-400 transform transition-all duration-500 ease-out 
               relative z-10 group-hover:rotate-90 group-hover:scale-110 drop-shadow-lg"
        fill="currentColor" 
        viewBox="0 0 24 24">
        <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>
      </svg>
      
      <!-- Moon Icon (Show when in light mode) -->
      <svg 
        *ngIf="themeService.isLight()" 
        class="w-6 h-6 text-purple-400 transform transition-all duration-500 ease-out 
               relative z-10 group-hover:-rotate-12 group-hover:scale-110 drop-shadow-lg"
        fill="currentColor" 
        viewBox="0 0 24 24">
        <path fill-rule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clip-rule="evenodd"/>
      </svg>
      
      <!-- Ripple effect on click -->
      <div class="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 
                  bg-white transition-opacity duration-200 pointer-events-none"></div>
    </button>
  `,
  styles: [`
    .theme-toggle-btn {
      position: relative;
      overflow: hidden;
    }
    
    .theme-toggle-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(29, 185, 84, 0.2), transparent);
      transition: left 0.5s ease-in-out;
    }
    
    .theme-toggle-btn:hover::before {
      left: 100%;
    }
  `]
})
export class ThemeToggleComponent {
  themeService = inject(ThemeToggleService);
  
  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
