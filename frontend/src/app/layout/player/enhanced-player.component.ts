import { Component, HostListener, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../core/services/player.service';
import { UiSfxService } from '../../core/services/ui-sfx.service';
import { PlayerAnimationsService } from '../../core/services/player-animations.service';
import { AdvancedVisualizerComponent } from '../../components/ui/advanced-visualizer.component';
import { PlayerTrackInfoComponent } from './components/player-track-info.component';
import { PlayerControlsComponent } from './components/player-controls.component';
import { PlayerProgressComponent } from './components/player-progress.component';
import { PlayerVolumeComponent } from './components/player-volume.component';

@Component({
  standalone: true,
  selector: 'app-layout-player',
  imports: [
    CommonModule, 
    AdvancedVisualizerComponent,
    PlayerTrackInfoComponent,
    PlayerControlsComponent,
    PlayerProgressComponent,
    PlayerVolumeComponent
  ],
  template: `
    <!-- Enhanced Player Bar with Glassmorphism -->
    <div class="elite-player-bar fixed bottom-0 left-0 right-0 h-[90px] z-[1000]
                flex items-center justify-between px-4 py-3
                bg-gradient-to-t from-black/95 via-gray-900/90 to-gray-800/85
                border-t border-green-500/20
                backdrop-blur-[24px] transition-all duration-500 ease-in-out
                shadow-[0_-4px_32px_rgba(0,0,0,0.8)]
                before:absolute before:inset-0 before:bg-gradient-to-r 
                before:from-green-500/5 before:via-transparent before:to-green-500/5
                before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500"
         [class.visualizer-active]="animations.state().visualizerActive"
         [style.background-color]="dynamicBgColor()"
         [@fadeIn]>
      
      <!-- Track Info Section -->
      <app-player-track-info 
        [track]="trackInfo()"
        [isPlaying]="isPlaying()"
        [isFavorite]="isFavorited()"
        class="flex-shrink-0">
      </app-player-track-info>

      <!-- Central Controls & Progress Section -->
      <div class="central-section flex flex-col items-center gap-2 flex-1 max-w-md">
        <!-- Control Buttons -->
        <app-player-controls
          [isPlaying]="isPlaying()"
          [isShuffleActive]="isShuffleActive()"
          [repeatMode]="repeatMode()"
          (togglePlay)="togglePlay()"
          (previous)="previousTrack()"
          (next)="nextTrack()"
          (shuffle)="toggleShuffle()"
          (repeat)="toggleRepeat()">
        </app-player-controls>

        <!-- Progress Bar -->
        <app-player-progress
          [progress]="progressInfo()"
          [isPlaying]="isPlaying()"
          (seek)="seekTo($event)">
        </app-player-progress>
      </div>

      <!-- Volume & Features Section -->
      <app-player-volume
        [volume]="currentVolume()"
        [isMuted]="isMuted()"
        (volumeChange)="setVolume($event)"
        (muteToggle)="toggleMute()"
        (queueToggle)="toggleQueue()"
        (deviceSelect)="selectDevice()"
        class="flex-shrink-0">
      </app-player-volume>

      <!-- Enhanced Visualizer Toggle -->
      <button class="visualizer-toggle-btn ml-3 p-2.5 rounded-full transition-all duration-300 ease-out
                     text-gray-400 hover:text-green-500 hover:bg-green-500/10
                     hover:shadow-lg hover:shadow-green-500/30
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50
                     relative group"
              [class.active]="animations.state().visualizerActive"
              [class.text-green-500]="animations.state().visualizerActive"
              (click)="toggleVisualizer()"
              (mouseenter)="onVisualizerHover()">
        
        <!-- Active indicator -->
        <div *ngIf="animations.state().visualizerActive" 
             class="absolute inset-0 rounded-full bg-green-500/20 animate-pulse"></div>
        
        <svg width="18" height="18" viewBox="0 0 24 24" class="relative z-10 transition-transform duration-300 group-hover:scale-110">
          <path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
        </svg>
      </button>
    </div>

    <!-- Advanced Visualizer Overlay -->
    <app-advanced-visualizer 
      *ngIf="showVisualizer" 
      class="fixed inset-0 z-[1001]">
    </app-advanced-visualizer>
  `,
  styles: [`
    .elite-player-bar {
      background: linear-gradient(
        to top,
        rgba(24, 24, 24, 0.98) 0%,
        rgba(0, 0, 0, 0.95) 100%
      );
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
    }
    
    .elite-player-bar::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(34, 197, 94, 0.3) 50%,
        transparent 100%
      );
    }
    
    .visualizer-toggle-btn.active {
      background: rgba(34, 197, 94, 0.1);
      border: 1px solid rgba(34, 197, 94, 0.3);
    }
    
    .elite-player-bar.visualizer-active {
      background: linear-gradient(
        to top,
        rgba(34, 197, 94, 0.15) 0%,
        rgba(0, 0, 0, 0.9) 100%
      );
    }
    
    /* Smooth fade-in animation */
    @keyframes fadeIn {
      from { 
        opacity: 0; 
        transform: translateY(100%); 
      }
      to { 
        opacity: 1; 
        transform: translateY(0); 
      }
    }
    
    .elite-player-bar {
      animation: fadeIn 0.5s ease-out;
    }
  `],
  animations: [
    // Angular animations could be added here for more complex transitions
  ]
})
export class EnhancedPlayerComponent {
  // Visualizer state
  showVisualizer = false;
  
  // Player state signals
  private isPlayingSignal = signal(false);
  private volumeSignal = signal(75);
  private isMutedSignal = signal(false);
  private shuffleSignal = signal(false);
  private repeatSignal = signal<'off' | 'all' | 'one'>('off');
  private favoritedSignal = signal(false);
  private currentTimeSignal = signal(0);
  private durationSignal = signal(0);

  constructor(
    public player: PlayerService, 
    private sfx: UiSfxService,
    public animations: PlayerAnimationsService
  ) {}
  
  // Computed properties
  isPlaying = computed(() => this.player.isPlaying() || this.isPlayingSignal());
  currentVolume = computed(() => this.player.volume() || this.volumeSignal());
  isMuted = computed(() => this.isMutedSignal());
  isShuffleActive = computed(() => this.shuffleSignal());
  repeatMode = computed(() => this.repeatSignal());
  isFavorited = computed(() => this.favoritedSignal());
  
  trackInfo = computed(() => ({ 
    title: this.player.currentTitle() || 'Summer of the Heart', 
    artist: this.player.currentArtist() || 'Neosynth', 
    cover: this.player.currentCover() || 'https://picsum.photos/56/56?random=1' 
  }));
  
  progressInfo = computed(() => ({
    current: this.currentTimeSignal(),
    duration: this.durationSignal() || 240,
    percentage: this.durationSignal() > 0 ? (this.currentTimeSignal() / this.durationSignal()) * 100 : 0
  }));
  
  dynamicBgColor = computed(() => {
    // Could be enhanced to extract colors from album art
    return this.isPlaying() 
      ? 'rgba(34, 197, 94, 0.05)' 
      : 'transparent';
  });

  // Player control methods
  togglePlay() {
    this.player.togglePlay();
    this.isPlayingSignal.update(state => !state);
    this.sfx.play('click');
  }

  previousTrack() {
    this.player.prev();
    this.sfx.play('click');
  }

  nextTrack() {
    this.player.next();
    this.sfx.play('click');
  }

  toggleShuffle() {
    this.shuffleSignal.update(state => !state);
    this.player.toggleShuffle();
    this.sfx.play('click');
  }

  toggleRepeat() {
    this.repeatSignal.update(current => {
      switch (current) {
        case 'off': return 'all';
        case 'all': return 'one';
        case 'one': return 'off';
        default: return 'off';
      }
    });
    this.sfx.play('click');
  }

  setVolume(volume: number) {
    this.volumeSignal.set(volume);
    this.player.setVolume(volume);
    if (volume > 0) {
      this.isMutedSignal.set(false);
    }
  }

  toggleMute() {
    this.isMutedSignal.update(state => !state);
    this.sfx.play('click');
  }

  seekTo(time: number) {
    this.currentTimeSignal.set(time);
    // Implement actual seek functionality
    // Seeking to time - logged securely
  }

  toggleQueue() {
    // Queue toggled - logged securely
    this.sfx.play('click');
  }

  selectDevice() {
    console.log('Device selection opened');
    this.sfx.play('click');
  }

  // Visualizer methods
  toggleVisualizer() {
    if (this.animations.state().visualizerActive) {
      this.animations.disableVisualizerMode();
      this.showVisualizer = false;
    } else {
      this.animations.enableVisualizerMode();
      this.showVisualizer = true;
    }
    this.sfx.play('click');
  }

  closeVisualizer() {
    this.animations.disableVisualizerMode();
    this.showVisualizer = false;
  }

  onVisualizerHover() {
    // Visualizer button hover effect
  }

  // Keyboard shortcuts
  @HostListener('window:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (event.target instanceof HTMLInputElement) return;
    
    switch (event.code) {
      case 'Space':
        event.preventDefault();
        this.togglePlay();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        this.previousTrack();
        break;
      case 'ArrowRight':
        event.preventDefault();
        this.nextTrack();
        break;
      case 'KeyM':
        event.preventDefault();
        this.toggleMute();
        break;
      case 'KeyS':
        event.preventDefault();
        this.toggleShuffle();
        break;
      case 'KeyR':
        event.preventDefault();
        this.toggleRepeat();
        break;
      case 'KeyV':
        event.preventDefault();
        this.toggleVisualizer();
        break;
    }
  }
}
