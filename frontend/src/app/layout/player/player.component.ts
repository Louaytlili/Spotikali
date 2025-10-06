import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../core/services/player.service';
import { UiSfxService } from '../../core/services/ui-sfx.service';
import { PlayerAnimationsService } from '../../core/services/player-animations.service';

@Component({
  standalone: true,
  selector: 'app-layout-player',
  imports: [CommonModule],
  template: `
  <div class="elite-player">
    
    <!-- Track Info Section -->
    <div class="track-info-elite">
      <div class="album-cover-container">
        <img [src]="track().cover" [alt]="track().title + ' cover'" 
             class="album-cover" 
             [class.playing-glow]="animations.isPlaying()" />
        <div class="cover-glow"></div>
      </div>
      <div class="track-text">
        <h5 class="track-title">
          {{track().title}}
        </h5>
        <p class="track-artist">
          {{track().artist}}
        </p>
      </div>
      <button class="heart-btn" [class.active]="false">
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    </div>

    <!-- Central Controls Section -->
    <div class="controls-elite">
      <div class="control-buttons">
        <button class="control-btn shuffle" (click)="toggleShuffle()" [class.active]="isShuffled()">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path fill="currentColor" d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L13.41 9.17l1.41 1.41 3.13-3.13L20 9.5V4h-5.5zM14.83 13.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
          </svg>
        </button>
        
        <button class="control-btn prev" (click)="previousTrack()">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path fill="currentColor" d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
          </svg>
        </button>

        <button class="play-pause-btn" (click)="togglePlay()" [class.playing]="playing()">
          <div class="absolute-ripple"></div>
          <div class="absolute-glow" [style.display]="playing() ? 'block' : 'none'"></div>
          
          <svg *ngIf="!playing()" class="play-icon" width="22" height="22" viewBox="0 0 24 24">
            <path fill="currentColor" d="M8 5v14l11-7z"/>
          </svg>
          <svg *ngIf="playing()" class="pause-icon" width="22" height="22" viewBox="0 0 24 24">
            <path fill="currentColor" d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
          </svg>
        </button>

        <button class="control-btn next" (click)="nextTrack()">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path fill="currentColor" d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
          </svg>
        </button>

        <button class="control-btn repeat" (click)="toggleRepeat()" [class.active]="isRepeat()">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path fill="currentColor" d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
          </svg>
        </button>
      </div>

      <!-- Progress Bar -->
      <div class="progress-container">
        <span class="time">{{formatTime(progress().current)}}</span>
        
        <div class="progress-bar-container" (click)="seekToPosition($event)">
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="progress().percentage">
              <div class="progress-wave" [style.display]="playing() ? 'block' : 'none'"></div>
            </div>
            <div class="progress-handle" [style.left.%]="progress().percentage"></div>
          </div>
        </div>

        <span class="time">{{formatTime(progress().duration)}}</span>
      </div>
    </div>

    <!-- Features Section -->
    <div class="features-elite">
      <button class="feature-btn queue">
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="currentColor" d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
        </svg>
      </button>

      <button class="feature-btn devices">
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="currentColor" d="M3 6h18V4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4v-2H3V6zm10 6H9v1.78c-.61.55-1 1.33-1 2.22s.39 1.67 1 2.22V20h4v-1.78c.61-.55 1-1.33 1-2.22s-.39-1.67-1-2.22V12zm-2 5.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM22 8h-6c-.5 0-1 .5-1 1v10c0 .5.5 1 1 1h6c.5 0 1-.5 1-1V9c0-.5-.5-1-1-1zm-1 10h-4v-8h4v8z"/>
        </svg>
      </button>

      <!-- Volume Control -->
      <div class="volume-control">
        <button class="volume-btn" (click)="toggleMute()">
          <svg *ngIf="volume() > 0" class="volume-high" width="16" height="16" viewBox="0 0 24 24">
            <path fill="currentColor" d="M3 10v4h4l5 5V5L7 10H3zm13.5 2c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77 0-4.28-2.99-7.86-7-8.77z"/>
          </svg>
          <svg *ngIf="volume() === 0" class="volume-muted" width="16" height="16" viewBox="0 0 24 24">
            <path fill="currentColor" d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
          </svg>
        </button>
        
        <div class="volume-slider">
          <input type="range" min="0" max="100" [value]="volume()" (input)="setVolume($event)" />
        </div>
      </div>

      <button class="feature-btn fullscreen">
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="currentColor" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
        </svg>
      </button>
    </div>
  </div>
  `,
  styles: [`
    :host {
      position: fixed !important;
      bottom: 0 !important;
      left: 0 !important;
      right: 0 !important;
      width: 100% !important;
      height: 90px !important;
      z-index: 1000 !important;
      display: block !important;
    }

    .elite-player {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: linear-gradient(180deg, rgba(24, 24, 24, 0.95) 0%, rgba(0, 0, 0, 0.98) 100%);
      border-top: 1px solid rgba(29, 185, 84, 0.2);
      backdrop-filter: blur(24px);
      box-shadow: 0 -4px 32px rgba(0, 0, 0, 0.8);
      animation: slideUpEntrance 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
    }

    @keyframes slideUpEntrance {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .track-info-elite {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 200px;
      flex-shrink: 0;
    }

    .album-cover-container {
      position: relative;
      flex-shrink: 0;
    }

    .album-cover {
      width: 56px;
      height: 56px;
      border-radius: 6px;
      object-fit: cover;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
    }

    .track-text {
      flex: 1;
      min-width: 0;
    }

    .track-title, .track-artist {
      margin: 0;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      cursor: pointer;
      transition: color 0.3s ease;
    }

    .track-title {
      font-size: 14px;
      font-weight: 500;
      color: #ffffff;
      margin-bottom: 4px;
    }

    .track-title:hover { color: #1db954; }

    .track-artist {
      font-size: 12px;
      color: #b3b3b3;
    }

    .track-artist:hover { color: #ffffff; }

    .heart-btn {
      background: transparent;
      border: none;
      color: #b3b3b3;
      padding: 8px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .heart-btn:hover {
      color: #1db954;
      background: rgba(29, 185, 84, 0.1);
      transform: scale(1.1);
    }

    .controls-elite {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      flex: 1;
      max-width: 480px;
    }

    .control-buttons {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .control-btn {
      background: transparent;
      border: none;
      color: #b3b3b3;
      padding: 8px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .control-btn:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      transform: scale(1.1);
    }

    .control-btn.active {
      color: #1db954;
      background: rgba(29, 185, 84, 0.1);
    }

    .control-btn.active:hover {
      color: #1ed760;
      background: rgba(29, 185, 84, 0.2);
    }

    .play-pause-btn {
      width: 56px;
      height: 56px;
      background: linear-gradient(135deg, #1db954 0%, #1ed760 100%);
      border: none;
      border-radius: 50%;
      color: #000000;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      box-shadow: 0 8px 32px rgba(29, 185, 84, 0.3);
      transition: all 0.3s ease;
    }

    .play-pause-btn:hover {
      transform: scale(1.1);
      box-shadow: 0 12px 40px rgba(29, 185, 84, 0.4);
    }

    .play-pause-btn:active {
      transform: scale(0.95);
    }

    .play-pause-btn.playing {
      box-shadow: 0 8px 32px rgba(29, 185, 84, 0.4);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0% { box-shadow: 0 8px 32px rgba(29, 185, 84, 0.4); }
      50% { box-shadow: 0 12px 40px rgba(29, 185, 84, 0.6); }
      100% { box-shadow: 0 8px 32px rgba(29, 185, 84, 0.4); }
    }

    .album-cover.playing-glow {
      box-shadow: 0 0 20px rgba(29, 185, 84, 0.5);
      animation: coverGlow 3s ease-in-out infinite alternate;
    }

    @keyframes coverGlow {
      from { 
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        transform: scale(1);
      }
      to { 
        box-shadow: 0 8px 24px rgba(29, 185, 84, 0.3);
        transform: scale(1.02);
      }
    }

    .progress-container {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      max-width: 500px;
    }

    .time {
      font-size: 12px;
      color: #b3b3b3;
      font-family: monospace;
      min-width: 42px;
      text-align: center;
    }

    .progress-bar-container {
      flex: 1;
      height: 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      position: relative;
    }

    .progress-bar {
      position: relative;
      height: 6px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 3px;
      width: 100%;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #1db954 0%, #1ed760 100%);
      border-radius: 3px;
      transition: width 0.1s ease;
      position: relative;
      overflow: hidden;
    }

    .progress-wave {
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      animation: wave 2s infinite linear;
    }

    @keyframes wave {
      0% { left: -100%; }
      100% { left: 100%; }
    }

    .progress-handle {
      position: absolute;
      top: 50%;
      width: 12px;
      height: 12px;
      background: #ffffff;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      opacity: 0;
      transition: opacity 0.2s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    }

    .progress-bar-container:hover .progress-handle {
      opacity: 1;
    }

    .features-elite {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .feature-btn {
      background: transparent;
      border: none;
      color: #b3b3b3;
      padding: 8px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
    }

    .feature-btn:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      transform: scale(1.1);
    }

    .volume-control {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .volume-btn {
      background: transparent;
      border: none;
      color: #b3b3b3;
      padding: 8px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .volume-btn:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      transform: scale(1.1);
    }

    .volume-slider {
      width: 80px;
    }

    .volume-slider input[type="range"] {
      width: 100%;
      height: 4px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      outline: none;
      appearance: none;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .volume-slider input[type="range"]::-webkit-slider-thumb {
      appearance: none;
      width: 12px;
      height: 12px;
      background: #ffffff;
      border-radius: 50%;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      transition: all 0.2s ease;
    }

    .volume-slider input[type="range"]::-webkit-slider-thumb:hover {
      transform: scale(1.2);
      background: #1db954;
    }

    .volume-slider:hover input[type="range"] {
      background: rgba(255, 255, 255, 0.3);
    }

    @media (max-width: 768px) {
      :host {
        height: 80px !important;
      }
      
      .elite-player {
        padding: 8px 12px;
        gap: 8px;
      }
      
      .track-info-elite {
        min-width: 120px;
        gap: 8px;
      }
      
      .album-cover {
        width: 48px;
        height: 48px;
      }
      
      .track-title {
        font-size: 13px;
      }
      
      .track-artist {
        font-size: 11px;
      }
      
      .controls-elite {
        max-width: 250px;
        gap: 6px;
      }
      
      .control-buttons {
        gap: 8px;
      }
      
      .play-pause-btn {
        width: 48px;
        height: 48px;
      }
      
      .control-btn {
        padding: 6px;
      }
      
      .volume-control {
        gap: 6px;
      }
      
      .volume-slider {
        width: 60px;
      }
      
      .features-elite {
        gap: 8px;
      }
      
      .time {
        font-size: 11px;
        min-width: 35px;
      }
    }

    @media (max-width: 480px) {
      .feature-btn.devices,
      .feature-btn.fullscreen {
        display: none;
      }
      
      .volume-control {
        display: none;
      }
      
      .track-text {
        max-width: 80px;
      }
    }
  `],
  providers: [PlayerService, UiSfxService, PlayerAnimationsService],
})
export class LayoutPlayerComponent {
  
  constructor(
    public player: PlayerService, 
    private sfx: UiSfxService,
    public animations: PlayerAnimationsService
  ) {}
  
  track = () => ({ 
    title: this.player.currentTitle() || 'Summer of the Heart', 
    artist: this.player.currentArtist() || 'Neosynth', 
    cover: this.player.currentCover() || 'https://picsum.photos/56' 
  });
  
  playing = () => this.player.isPlaying();
  progress = () => ({
    current: this.player.currentTime ? this.player.currentTime() : 145,
    duration: this.player.duration ? this.player.duration() : 230,
    percentage: this.player.progress ? this.player.progress() : 63
  });
  volume = () => this.player.volume() || 75;

  togglePlay() {
    this.player.togglePlay();
    this.sfx.play('click');
  }

  toggleShuffle() {
    this.player.toggleShuffle();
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

  isShuffled() {
    return this.player.shuffle();
  }

  toggleRepeat() {
    this.player.toggleRepeat();
    this.sfx.play('click');
  }

  isRepeat() {
    return this.player.repeatMode() !== 'off';
  }

  toggleMute() {
    // Implement mute by setting volume to 0 or restoring
    if (this.volume() > 0) {
      this.player.setVolume(0);
    } else {
      this.player.setVolume(75);
    }
  }

  setVolume(event: any) {
    this.player.setVolume(event.target.value);
  }

  seekToPosition(event: MouseEvent) {
    const container = event.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const percent = ((event.clientX - rect.left) / rect.width) * 100;
    this.player.seekToPercent(percent);
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
}
