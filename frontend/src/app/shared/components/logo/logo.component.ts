import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-logo',
  imports: [CommonModule],
  template: `
    <div class="logo-container flex items-center gap-3 transition-all duration-300 ease-in-out group"
         [class]="containerClass">
      <!-- Minimal Music Note Icon -->
      <div class="icon-container relative">
        <svg 
          [attr.width]="iconSize" 
          [attr.height]="iconSize" 
          viewBox="0 0 24 24" 
          class="logo-icon transform transition-all duration-300 ease-in-out group-hover:scale-110"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg">
          
          <!-- Music Note -->
          <path 
            d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" 
            fill="currentColor" 
            class="text-green-500 dark:text-green-400 group-hover:text-green-400 dark:group-hover:text-green-300 transition-colors duration-300"/>
          
          <!-- Subtle glow effect -->
          <path 
            d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" 
            fill="none"
            stroke="currentColor"
            stroke-width="0.5"
            class="text-green-500 dark:text-green-400 opacity-30 animate-pulse"/>
        </svg>
      </div>
      
      <!-- App Name (Optional) -->
      <span 
        *ngIf="showText"
        class="logo-text font-bold transition-all duration-300 ease-in-out
               text-white dark:text-white group-hover:text-green-400 dark:group-hover:text-green-300"
        [class]="textClass">
        Spotikali
      </span>
    </div>
  `,
  styles: [`
    .logo-container {
      cursor: pointer;
      user-select: none;
    }
    
    .logo-icon {
      filter: drop-shadow(0 0 8px rgba(29, 185, 84, 0.3));
    }
    
    .logo-container:hover .logo-icon {
      filter: drop-shadow(0 0 12px rgba(29, 185, 84, 0.5));
    }
    
    .animate-ping {
      animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
    }
    
    @keyframes ping {
      75%, 100% {
        transform: scale(1.1);
        opacity: 0;
      }
    }
  `]
})
export class LogoComponent {
  @Input() iconSize: string = '32';
  @Input() showText: boolean = true;
  @Input() containerClass: string = '';
  @Input() textClass: string = 'text-xl';
}
