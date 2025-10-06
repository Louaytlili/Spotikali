import { Component, inject, ViewChild, ElementRef, OnDestroy, HostListener, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService, FavoritesService, ToastService } from '../../core';
import { QueueService } from '../../core/services/queue.service';
import { QueueComponent } from '../queue/queue.component';
import { VisualizerComponent } from '../ui/visualizer.component';
import { PlayerControlsEnhancedComponent } from './player-controls-enhanced.component';
import { ProgressBarEnhancedComponent } from './progress-bar-enhanced.component';
import { Track } from '../../core/models/player-angular.types';

@Component({
  selector: 'app-player-enhanced',
  standalone: true,
  imports: [
    CommonModule, 
    QueueComponent, 
    PlayerControlsEnhancedComponent,
    ProgressBarEnhancedComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="player-root" 
       role="region" 
       aria-label="Audio player" 
       [class.playing]="service.isPlaying()" 
       [class.minimized]="isMinimized()">
    
    <!-- Mobile Layout (< 768px) -->
    <div *ngIf="isMobile()" class="mobile-player">
      <!-- Mobile Mini Player -->
      <div class="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700/50 px-4 py-3">
        <div class="flex items-center space-x-3">
          <!-- Track Info - Compact -->
          <div *ngIf="currentTrack()" class="flex items-center space-x-3 flex-1 min-w-0">
            <img
              [src]="currentTrack()?.albumArt || '/assets/library.png'"
              [alt]="currentTrack()?.album"
              class="w-12 h-12 rounded-lg object-cover flex-shrink-0"
              loading="lazy"
            />
            <div class="min-w-0 flex-1">
              <p class="text-white text-sm font-medium truncate">{{ currentTrack()?.title }}</p>
              <p class="text-gray-400 text-xs truncate">{{ currentTrack()?.artist }}</p>
            </div>
          </div>
          
          <!-- Mobile Controls -->
          <div class="flex items-center space-x-4 flex-shrink-0">
            <app-player-controls-enhanced
              [isPlaying]="service.isPlaying()"
              [isLoading]="isLoading()"
              [shuffleMode]="service.shuffle()"
              [repeatMode]="getRepeatMode()"
              [compact]="true"
              (playPause)="onTogglePlay()"
              (next)="service.next()"
              (previous)="service.prev()"
              (shuffle)="service.toggleShuffle()"
              (repeat)="service.toggleRepeat()">
            </app-player-controls-enhanced>
          </div>
        </div>
        
        <!-- Mobile Progress Bar -->
        <div class="mt-3">
          <app-progress-bar-enhanced
            [currentTime]="currentTime()"
            [duration]="duration()"
            [bufferedTime]="bufferedTime()"
            [compact]="true"
            (seek)="onSeek($event)">
          </app-progress-bar-enhanced>
        </div>
      </div>
    </div>

    <!-- Tablet Layout (768px - 1023px) -->
    <div *ngIf="isTablet()" class="tablet-player">
      <div class="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700/50 px-6 py-4">
        <!-- Tablet Progress Bar - Top -->
        <div class="mb-4">
          <app-progress-bar-enhanced
            [currentTime]="currentTime()"
            [duration]="duration()"
            [bufferedTime]="bufferedTime()"
            (seek)="onSeek($event)">
          </app-progress-bar-enhanced>
        </div>
        
        <!-- Tablet Main Content -->
        <div class="flex items-center justify-between">
          <!-- Left: Track Info -->
          <div class="flex-1 max-w-xs">
            <div *ngIf="currentTrack()" class="flex items-center space-x-3">
              <img
                [src]="currentTrack()?.albumArt || '/assets/library.png'"
                [alt]="currentTrack()?.album"
                class="w-16 h-16 rounded-lg object-cover"
                loading="lazy"
              />
              <div class="min-w-0">
                <h3 class="text-white font-medium truncate">{{ currentTrack()?.title }}</h3>
                <p class="text-gray-400 text-sm truncate">{{ currentTrack()?.artist }}</p>
              </div>
            </div>
          </div>
          
          <!-- Center: Controls -->
          <div class="flex-shrink-0 mx-8">
            <app-player-controls-enhanced
              [isPlaying]="service.isPlaying()"
              [isLoading]="isLoading()"
              [shuffleMode]="service.shuffle()"
              [repeatMode]="getRepeatMode()"
              (playPause)="onTogglePlay()"
              (next)="service.next()"
              (previous)="service.prev()"
              (shuffle)="service.toggleShuffle()"
              (repeat)="service.toggleRepeat()">
            </app-player-controls-enhanced>
          </div>
          
          <!-- Right: Volume -->
          <div class="flex-1 max-w-xs flex justify-end">
            <div class="volume-control">
              <!-- Volume control implementation -->
              <button class="p-2 text-gray-400 hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop Layout (≥ 1024px) -->
    <div *ngIf="isDesktop()" class="desktop-player">
      <div class="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700/50">
        <!-- Desktop Progress Bar - Full Width -->
        <div class="px-6">
          <app-progress-bar-enhanced
            [currentTime]="currentTime()"
            [duration]="duration()"
            [bufferedTime]="bufferedTime()"
            (seek)="onSeek($event)">
          </app-progress-bar-enhanced>
        </div>
        
        <!-- Desktop Main Player -->
        <div class="flex items-center justify-between px-6 py-4">
          <!-- Left Section: Track Info (25%) -->
          <div class="flex-1 max-w-sm">
            <div *ngIf="currentTrack()" class="flex items-center space-x-4">
              <img
                [src]="currentTrack()?.albumArt || '/assets/library.png'"
                [alt]="currentTrack()?.album"
                class="w-20 h-20 rounded-lg object-cover"
                loading="lazy"
              />
              <div class="min-w-0 flex-1">
                <h3 class="text-white font-medium truncate">{{ currentTrack()?.title }}</h3>
                <p class="text-gray-400 text-sm truncate">{{ currentTrack()?.artist }}</p>
                <p class="text-gray-500 text-xs truncate">{{ currentTrack()?.album }}</p>
                
                <!-- Action buttons -->
                <div class="flex items-center space-x-2 mt-2">
                  <button 
                    class="p-1 text-gray-400 hover:text-white transition-colors"
                    [class.text-red-500]="isFavorited()"
                    (click)="toggleFavorite()"
                    aria-label="Toggle favorite">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.1 21.35l-1.1-.99C5.14 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.86l-1.0.99z"/>
                    </svg>
                  </button>
                  
                  <button 
                    class="p-1 text-gray-400 hover:text-white transition-colors"
                    aria-label="Add to playlist">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14 10H2v2h12v-2zm0-4H2v2h12V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 16h8v-2H2v2z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Center Section: Player Controls (50%) -->
          <div class="flex-1 flex justify-center">
            <app-player-controls-enhanced
              [isPlaying]="service.isPlaying()"
              [isLoading]="isLoading()"
              [shuffleMode]="service.shuffle()"
              [repeatMode]="getRepeatMode()"
              (playPause)="onTogglePlay()"
              (next)="service.next()"
              (previous)="service.prev()"
              (shuffle)="service.toggleShuffle()"
              (repeat)="service.toggleRepeat()">
            </app-player-controls-enhanced>
          </div>
          
          <!-- Right Section: Volume + Additional Controls (25%) -->
          <div class="flex-1 flex items-center justify-end space-x-4 max-w-sm">
            <!-- Volume Control -->
            <div class="volume-control flex items-center space-x-2">
              <button 
                class="p-2 text-gray-400 hover:text-white transition-colors"
                (click)="toggleMute()"
                [attr.aria-label]="isMuted() ? 'Unmute' : 'Mute'">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path *ngIf="!isMuted()" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                  <path *ngIf="isMuted()" d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
              </button>
              
              <!-- Volume Slider -->
              <input 
                type="range" 
                min="0" 
                max="100" 
                [value]="volumePercentage()"
                (input)="onVolumeChange($event)"
                class="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                aria-label="Volume">
            </div>
            
            <!-- Queue Toggle Button -->
            <button
              (click)="toggleQueue()"
              [class]="getQueueButtonClass()"
              aria-label="Toggle queue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 12h18M3 6h18M3 18h18"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Queue Overlay -->
    <app-queue 
      *ngIf="queue.isOpen()" 
      class="player-queue-overlay">
    </app-queue>
  </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .player-root {
      background: linear-gradient(180deg, rgba(24,24,24,0.95), rgba(12,12,12,0.95));
      border-top: 1px solid rgba(255,255,255,0.04);
      box-shadow: 0 -6px 30px rgba(0,0,0,0.6);
      transition: transform 320ms cubic-bezier(.2,.9,.2,1), height 320ms cubic-bezier(.2,.9,.2,1);
    }
    
    .player-root.minimized {
      position: fixed;
      right: 18px;
      left: auto;
      bottom: 18px;
      width: 320px;
      border-radius: 12px;
      padding: 8px 10px;
      transform: translateY(0);
      z-index: 9999;
      box-shadow: 0 10px 40px rgba(0,0,0,0.6);
    }
    
    .slider::-webkit-slider-thumb {
      appearance: none;
      height: 12px;
      width: 12px;
      border-radius: 50%;
      background: #ffffff;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .slider::-webkit-slider-thumb:hover {
      transform: scale(1.2);
      box-shadow: 0 0 0 8px rgba(255, 255, 255, 0.1);
    }
    
    .slider::-moz-range-thumb {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #ffffff;
      cursor: pointer;
      border: none;
      transition: all 0.2s ease;
    }
    
    .slider::-moz-range-thumb:hover {
      transform: scale(1.2);
      box-shadow: 0 0 0 8px rgba(255, 255, 255, 0.1);
    }
    
    @media (max-width: 767px) {
      .mobile-player { display: block; }
      .tablet-player, .desktop-player { display: none; }
    }
    
    @media (min-width: 768px) and (max-width: 1023px) {
      .tablet-player { display: block; }
      .mobile-player, .desktop-player { display: none; }
    }
    
    @media (min-width: 1024px) {
      .desktop-player { display: block; }
      .mobile-player, .tablet-player { display: none; }
    }
  `]
})
export class PlayerEnhancedComponent implements OnDestroy {
  protected service = inject(PlayerService);
  private favorites = inject(FavoritesService);
  private toast = inject(ToastService);
  protected queue = inject(QueueService);

  // Reactive signals for state management
  private screenWidth = signal(typeof window !== 'undefined' ? window.innerWidth : 1024);
  protected currentTrack = computed(() => this.getCurrentTrack());
  protected currentTime = signal(0);
  protected duration = signal(0);
  protected bufferedTime = signal(0);
  protected volume = signal(70);
  protected isLoading = signal(false);
  protected isMuted = signal(false);

  // Responsive layout computed properties
  protected isMobile = computed(() => this.screenWidth() < 768);
  protected isTablet = computed(() => this.screenWidth() >= 768 && this.screenWidth() < 1024);
  protected isDesktop = computed(() => this.screenWidth() >= 1024);
  protected volumePercentage = computed(() => this.volume());

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.screenWidth.set((event.target as Window).innerWidth);
  }

  ngOnDestroy(): void {
    // Cleanup handled by Angular
  }

  protected isMinimized(): boolean {
    // Implementation for minimized state
    return false;
  }

  protected onTogglePlay(): void {
    if (this.service.isPlaying()) {
      this.service.pause();
    } else {
      this.service.play();
    }
  }

  protected onSeek(time: number): void {
    // Implementation for seeking
    this.currentTime.set(time);
  }

  protected onVolumeChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const volume = parseInt(target.value, 10);
    this.volume.set(volume);
  }

  protected toggleMute(): void {
    this.isMuted.update(muted => !muted);
  }

  protected toggleQueue(): void {
    this.queue.toggle();
  }

  protected toggleFavorite(): void {
    const track = this.currentTrack();
    if (track) {
      // Call the appropriate favorites service method
      try {
        this.favorites.toggleFavorite(track);
      } catch (error) {
        console.log('Toggle favorite:', track.id, error);
      }
    }
  }

  protected isFavorited(): boolean {
    const track = this.currentTrack();
    return track ? this.favorites.isFavorite(track) : false;
  }

  protected getRepeatMode(): 'none' | 'one' | 'all' {
    const mode = this.service.repeatMode();
    if (mode === 'off') return 'none';
    if (mode === 'one') return 'one';
    if (mode === 'all') return 'all';
    return 'none';
  }

  protected getQueueButtonClass(): string {
    const baseClasses = `
      p-2 rounded-lg transition-all duration-200 ease-out
      focus:outline-none focus:ring-2 focus:ring-green-500/50
    `;
    
    const stateClasses = this.queue.isOpen()
      ? 'text-green-400 bg-white/10'
      : 'text-gray-400 hover:text-white hover:bg-white/5';
    
    return `${baseClasses} ${stateClasses}`;
  }

  private getCurrentTrack(): Track | null {
    // Mock implementation - replace with actual service call
    return {
      id: '1',
      title: 'Sample Track',
      artist: 'Sample Artist', 
      album: 'Sample Album',
      duration: 180,
      albumArt: '/assets/library.png',
      url: '/assets/sample-track.mp3' // Required by Angular Track interface
    };
  }
}
