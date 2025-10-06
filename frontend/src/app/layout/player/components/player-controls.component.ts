import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerAnimationsService } from '../../../core/services/player-animations.service';

@Component({
  standalone: true,
  selector: 'app-player-controls',
  imports: [CommonModule],
  template: `
    <div class="controls-elite flex items-center justify-center gap-4">
      <!-- Shuffle Button -->
      <button class="control-btn shuffle relative group
                     w-11 h-11 rounded-full flex items-center justify-center
                     transition-all duration-300 ease-out
                     text-gray-400 hover:text-white 
                     hover:bg-white/10 hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50"
              [class.active]="isShuffleActive"
              [class.text-green-500]="isShuffleActive"
              (click)="onShuffle()"
              (mouseenter)="onButtonHover($event)">
        
        <div *ngIf="isShuffleActive" class="absolute inset-0 rounded-full bg-green-500/20 animate-pulse"></div>
        
        <svg width="16" height="16" viewBox="0 0 24 24" class="relative z-10 transition-transform duration-300 group-hover:rotate-12">
          <path fill="currentColor" d="M14.83 13.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13zM14.5 4l2.04 2.04L13.41 9.17l1.41 1.41 3.13-3.13L20 9.5V4h-5.5zm-11.83 9.83l1.41 1.41 2.13-2.13L7.5 14.5 4 18l1.5 1.5L9 16l1.41 1.41L2.67 25.17z"/>
        </svg>
      </button>
      
      <!-- Previous Button -->
      <button class="control-btn prev relative group
                     w-11 h-11 rounded-full flex items-center justify-center
                     transition-all duration-300 ease-out
                     text-gray-400 hover:text-white 
                     hover:bg-white/10 hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50"
              (click)="onPrevious()"
              (mouseenter)="onButtonHover($event)">
        
        <svg width="18" height="18" viewBox="0 0 24 24" class="relative z-10 transition-transform duration-300 group-hover:-translate-x-0.5">
          <path fill="currentColor" d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
        </svg>
      </button>

      <!-- Main Play/Pause Button -->
      <button class="play-pause-btn relative group
                     w-14 h-14 rounded-full flex items-center justify-center
                     bg-gradient-to-r from-green-500 to-green-400 
                     hover:from-green-400 hover:to-green-300
                     text-black shadow-xl hover:shadow-2xl hover:shadow-green-500/50
                     transform transition-all duration-300 ease-out
                     hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-4 focus:ring-green-500/50
                     overflow-hidden" 
              [class.playing]="isPlaying"
              (click)="onTogglePlay()"
              (mouseenter)="onMainButtonHover($event)">
        
        <!-- Ripple effect on click -->
        <div class="absolute inset-0 rounded-full bg-white/20 scale-0 
                    group-active:scale-110 transition-transform duration-200 ease-out"></div>
        
        <!-- Pulsing glow when playing -->
        <div *ngIf="isPlaying" 
             class="absolute inset-0 rounded-full bg-green-400/40 animate-ping"></div>
        
        <!-- Rotating border when playing -->
        <div *ngIf="isPlaying" 
             class="absolute inset-0 rounded-full border-2 border-green-300/50 animate-spin"
             style="animation-duration: 3s;"></div>
        
        <!-- Play Icon -->
        <svg *ngIf="!isPlaying" width="24" height="24" viewBox="0 0 24 24" 
             class="ml-1 relative z-10 transition-all duration-200">
          <path fill="currentColor" d="M8 5v14l11-7z"/>
        </svg>
        
        <!-- Pause Icon -->
        <svg *ngIf="isPlaying" width="24" height="24" viewBox="0 0 24 24" 
             class="relative z-10 transition-all duration-200">
          <path fill="currentColor" d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
        </svg>
        
        <!-- Inner glow effect -->
        <div class="absolute inset-2 rounded-full bg-gradient-to-r from-white/10 to-transparent 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>

      <!-- Next Button -->
      <button class="control-btn next relative group
                     w-11 h-11 rounded-full flex items-center justify-center
                     transition-all duration-300 ease-out
                     text-gray-400 hover:text-white 
                     hover:bg-white/10 hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50"
              (click)="onNext()"
              (mouseenter)="onButtonHover($event)">
        
        <svg width="18" height="18" viewBox="0 0 24 24" class="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">
          <path fill="currentColor" d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
        </svg>
      </button>

      <!-- Repeat Button -->
      <button class="control-btn repeat relative group
                     w-11 h-11 rounded-full flex items-center justify-center
                     transition-all duration-300 ease-out
                     text-gray-400 hover:text-white 
                     hover:bg-white/10 hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50"
              [class.active]="repeatMode !== 'off'"
              [class.text-green-500]="repeatMode !== 'off'"
              (click)="onRepeat()"
              (mouseenter)="onButtonHover($event)">
        
        <div *ngIf="repeatMode !== 'off'" class="absolute inset-0 rounded-full bg-green-500/20 animate-pulse"></div>
        
        <!-- Repeat One indicator -->
        <div *ngIf="repeatMode === 'one'" 
             class="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full"></div>
        
        <svg width="16" height="16" viewBox="0 0 24 24" class="relative z-10 transition-transform duration-300 group-hover:rotate-180">
          <path fill="currentColor" d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
        </svg>
      </button>
    </div>
  `,
  styles: [`
    .control-btn:hover {
      backdrop-filter: blur(12px);
    }
    
    .play-pause-btn {
      box-shadow: 
        0 4px 16px rgba(34, 197, 94, 0.4),
        0 8px 32px rgba(0, 0, 0, 0.3);
    }
    
    .play-pause-btn:hover {
      box-shadow: 
        0 8px 24px rgba(34, 197, 94, 0.6),
        0 12px 48px rgba(0, 0, 0, 0.4);
    }
    
    .play-pause-btn.playing {
      animation: playingPulse 2s ease-in-out infinite;
    }
    
    @keyframes playingPulse {
      0%, 100% { box-shadow: 0 4px 16px rgba(34, 197, 94, 0.4), 0 8px 32px rgba(0, 0, 0, 0.3); }
      50% { box-shadow: 0 8px 24px rgba(34, 197, 94, 0.6), 0 12px 48px rgba(0, 0, 0, 0.4); }
    }
    
    .control-btn.active {
      background: rgba(34, 197, 94, 0.1);
      border: 1px solid rgba(34, 197, 94, 0.3);
    }
  `]
})
export class PlayerControlsComponent {
  @Input() isPlaying = false;
  @Input() isShuffleActive = false;
  @Input() repeatMode: 'off' | 'all' | 'one' = 'off';
  
  @Output() togglePlay = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() shuffle = new EventEmitter<void>();
  @Output() repeat = new EventEmitter<void>();
  
  private animations = inject(PlayerAnimationsService);

  onTogglePlay() {
    this.togglePlay.emit();
  }

  onPrevious() {
    this.previous.emit();
  }

  onNext() {
    this.next.emit();
  }

  onShuffle() {
    this.shuffle.emit();
  }

  onRepeat() {
    this.repeat.emit();
  }

  onButtonHover(event: Event) {
    const element = event.target as HTMLElement;
    this.animations.triggerHoverAnimation(element);
  }

  onMainButtonHover(event: Event) {
    const element = event.target as HTMLElement;
    this.animations.triggerHoverAnimation(element);
  }
}
