import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerAnimationsService } from '../../../core/services/player-animations.service';

interface TrackInfo {
  title: string;
  artist: string;
  cover: string;
}

@Component({
  standalone: true,
  selector: 'app-player-track-info',
  imports: [CommonModule],
  template: `
    <div class="track-info-elite flex items-center gap-3 min-w-[200px] flex-shrink-0">
      <!-- Album Cover with Dynamic Background Effect -->
      <div class="album-cover-container relative group cursor-pointer"
           (click)="onCoverClick()"
           (mouseenter)="onHover()"
           (mouseleave)="onHoverEnd()">
        <img [src]="track.cover" 
             [alt]="track.title + ' cover'" 
             class="album-cover w-14 h-14 rounded-lg object-cover
                    transition-all duration-500 ease-out
                    group-hover:scale-105 group-hover:shadow-2xl 
                    shadow-lg shadow-black/30"
             [class.playing-glow]="isPlaying" />
        
        <!-- Animated cover glow -->
        <div class="cover-glow absolute inset-0 rounded-lg bg-gradient-to-br from-green-500/30 to-green-400/20 
                    opacity-0 transition-all duration-500 group-hover:opacity-100
                    animate-pulse" [class.animate-pulse]="isPlaying"></div>
        
        <!-- Subtle border animation -->
        <div class="absolute inset-0 rounded-lg border border-green-500/0 
                    transition-all duration-500 group-hover:border-green-500/40"></div>
      </div>

      <!-- Track Text Information -->
      <div class="track-text flex-1 min-w-0">
        <h5 class="track-title text-sm font-semibold text-white truncate
                   transition-all duration-300 hover:text-green-400 cursor-pointer
                   hover:scale-[1.02] transform-gpu" 
            (click)="onTitleClick()">
          {{ track.title }}
        </h5>
        <p class="track-artist text-xs text-gray-400 truncate
                  transition-all duration-300 hover:text-green-300 cursor-pointer
                  opacity-90 hover:opacity-100" 
           (click)="onArtistClick()">
          {{ track.artist }}
        </p>
      </div>

      <!-- Enhanced Heart Button -->
      <button class="heart-btn relative p-2.5 rounded-full 
                     transition-all duration-300 ease-out
                     text-gray-400 hover:text-green-500 
                     hover:bg-green-500/10 hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50
                     group"
              [class.active]="isFavorite"
              [class.text-green-500]="isFavorite"
              (click)="toggleFavorite()"
              (mouseenter)="onHeartHover()">
        
        <!-- Heart pulse animation when favorited -->
        <div *ngIf="isFavorite" class="absolute inset-0 rounded-full bg-green-500/20 
                    animate-ping opacity-75"></div>
        
        <svg width="16" height="16" viewBox="0 0 24 24" 
             class="transition-all duration-300 group-hover:scale-110 relative z-10">
          <path fill="currentColor" 
                [attr.d]="isFavorite 
                  ? 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
                  : 'M12.1 18.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z'"/>
        </svg>
      </button>
    </div>
  `,
  styles: [`
    .playing-glow {
      box-shadow: 0 0 20px rgba(34, 197, 94, 0.4), 
                  0 4px 16px rgba(0, 0, 0, 0.3);
    }
    
    .heart-btn.active {
      animation: heartBeat 1s ease-in-out;
    }
    
    @keyframes heartBeat {
      0% { transform: scale(1); }
      14% { transform: scale(1.2); }
      28% { transform: scale(1); }
      42% { transform: scale(1.15); }
      70% { transform: scale(1); }
    }
    
    .album-cover-container:hover .cover-glow {
      animation: glow-pulse 2s ease-in-out infinite;
    }
    
    @keyframes glow-pulse {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.6; }
    }
  `]
})
export class PlayerTrackInfoComponent {
  @Input() track!: TrackInfo;
  @Input() isPlaying = false;
  @Input() isFavorite = false;
  
  private animations = inject(PlayerAnimationsService);

  onCoverClick() {
    // Could open full player view or album details
    console.log('Cover clicked:', this.track.title);
  }

  onTitleClick() {
    // Could navigate to track details
    console.log('Title clicked:', this.track.title);
  }

  onArtistClick() {
    // Could navigate to artist page
    console.log('Artist clicked:', this.track.artist);
  }

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
    console.log('Favorite toggled:', this.isFavorite);
  }

  onHover() {
    // Trigger hover animations
  }

  onHoverEnd() {
    // End hover animations
  }

  onHeartHover() {
    // Heart button specific hover effect
  }
}
