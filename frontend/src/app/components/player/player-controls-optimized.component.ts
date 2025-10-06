import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-controls',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="controls-container">
      <button 
        class="control-btn shuffle-btn"
        [class.active]="isShuffling"
        (click)="onShuffle()"
        [attr.aria-label]="isShuffling ? 'Disable shuffle' : 'Enable shuffle'"
        type="button"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>
        </svg>
      </button>

      <button 
        class="control-btn"
        (click)="onPrevious()"
        [disabled]="!hasPrevious"
        aria-label="Previous track"
        type="button"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                d="M19 20L9 12l10-8v16zM5 19V5"/>
        </svg>
      </button>

      <button 
        class="control-btn play-pause-btn"
        (click)="onPlayPause()"
        [disabled]="isLoading"
        [attr.aria-label]="isPlaying ? 'Pause' : 'Play'"
        type="button"
      >
        <div class="play-pause-icon" [class.loading]="isLoading">
          <svg *ngIf="!isLoading && !isPlaying" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M8 5v14l11-7z"/>
          </svg>
          <svg *ngIf="!isLoading && isPlaying" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M6 4h4v16H6V4zM14 4h4v16h-4V4z"/>
          </svg>
          <div *ngIf="isLoading" class="loading-spinner"></div>
        </div>
      </button>

      <button 
        class="control-btn"
        (click)="onNext()"
        [disabled]="!hasNext"
        aria-label="Next track"
        type="button"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                d="M5 4l10 8L5 20V4zM19 5v14"/>
        </svg>
      </button>

      <button 
        class="control-btn repeat-btn"
        [class.active]="repeatMode !== 'none'"
        [class.repeat-one]="repeatMode === 'track'"
        (click)="onRepeat()"
        [attr.aria-label]="getRepeatLabel()"
        type="button"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3"/>
        </svg>
        <span *ngIf="repeatMode === 'track'" class="repeat-indicator">1</span>
      </button>
    </div>
  `,
  styles: [`
    .controls-container {
      display: flex;
      align-items: center;
      gap: 8px;
      justify-content: center;
      flex: 1;
      max-width: 300px;
    }

    .control-btn {
      background: none;
      border: none;
      padding: 8px;
      cursor: pointer;
      color: #b3b3b3;
      transition: all 0.2s ease;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      min-width: 32px;
      min-height: 32px;
    }

    .control-btn:hover:not(:disabled) {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      transform: scale(1.05);
    }

    .control-btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .control-btn.active {
      color: #1db954;
    }

    .play-pause-btn {
      background: #1db954;
      color: #000000;
      width: 48px;
      height: 48px;
      min-width: 48px;
      min-height: 48px;
      font-size: 20px;
    }

    .play-pause-btn:hover:not(:disabled) {
      background: #1ed760;
      transform: scale(1.05);
    }

    .play-pause-btn:disabled {
      background: #535353;
      color: #b3b3b3;
    }

    .play-pause-icon {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid transparent;
      border-top: 2px solid currentColor;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .repeat-indicator {
      position: absolute;
      top: -2px;
      right: -2px;
      font-size: 8px;
      font-weight: bold;
      background: #1db954;
      color: #000000;
      border-radius: 50%;
      width: 12px;
      height: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }

    /* Mobile responsive */
    @media (max-width: 768px) {
      .controls-container {
        gap: 4px;
      }

      .control-btn {
        padding: 6px;
        min-width: 28px;
        min-height: 28px;
      }

      .play-pause-btn {
        width: 40px;
        height: 40px;
        min-width: 40px;
        min-height: 40px;
      }
    }

    @media (max-width: 480px) {
      .shuffle-btn,
      .repeat-btn {
        display: none;
      }
    }
  `]
})
export class PlayerControlsOptimizedComponent {
  @Input() isPlaying = false;
  @Input() isLoading = false;
  @Input() isShuffling = false;
  @Input() repeatMode: 'none' | 'track' | 'playlist' = 'none';
  @Input() hasPrevious = false;
  @Input() hasNext = false;

  @Output() playPause = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() shuffle = new EventEmitter<void>();
  @Output() repeat = new EventEmitter<void>();

  onPlayPause(): void {
    this.playPause.emit();
  }

  onPrevious(): void {
    this.previous.emit();
  }

  onNext(): void {
    this.next.emit();
  }

  onShuffle(): void {
    this.shuffle.emit();
  }

  onRepeat(): void {
    this.repeat.emit();
  }

  getRepeatLabel(): string {
    switch (this.repeatMode) {
      case 'track':
        return 'Repeat current track';
      case 'playlist':
        return 'Repeat playlist';
      default:
        return 'Enable repeat';
    }
  }
}