import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-progress',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="progress-container">
      <span class="time-display current-time" aria-label="Current time">
        {{ formatTime(currentTime) }}
      </span>
      
      <div class="progress-bar-container" 
           (click)="onProgressClick($event)"
           role="slider"
           [attr.aria-label]="'Seek to position in track'"
           [attr.aria-valuemin]="0"
           [attr.aria-valuemax]="duration"
           [attr.aria-valuenow]="currentTime"
           [attr.aria-valuetext]="formatTime(currentTime) + ' of ' + formatTime(duration)"
           tabindex="0"
           (keydown)="onKeyDown($event)">
        
        <div class="progress-track">
          <div class="progress-fill" 
               [style.width.%]="progressPercentage">
          </div>
          <div class="progress-handle" 
               [style.left.%]="progressPercentage"
               (mousedown)="startDrag($event)"
               (touchstart)="startDrag($event)">
          </div>
        </div>
        
        <!-- Loading indicator -->
        <div *ngIf="isLoading" class="loading-indicator">
          <div class="loading-bar"></div>
        </div>
      </div>
      
      <span class="time-display total-time" aria-label="Total duration">
        {{ formatTime(duration) }}
      </span>
    </div>
  `,
  styles: [`
    .progress-container {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      min-width: 0;
    }

    .time-display {
      font-size: 11px;
      color: #b3b3b3;
      font-variant-numeric: tabular-nums;
      min-width: 40px;
      text-align: center;
    }

    .progress-bar-container {
      flex: 1;
      height: 12px;
      cursor: pointer;
      position: relative;
      display: flex;
      align-items: center;
      border-radius: 6px;
      transition: all 0.2s ease;
    }

    .progress-bar-container:hover {
      transform: scaleY(1.2);
    }

    .progress-bar-container:focus {
      outline: 2px solid #1db954;
      outline-offset: 2px;
    }

    .progress-track {
      width: 100%;
      height: 4px;
      background: #404040;
      border-radius: 2px;
      position: relative;
      overflow: hidden;
    }

    .progress-bar-container:hover .progress-track {
      height: 6px;
      border-radius: 3px;
    }

    .progress-fill {
      height: 100%;
      background: #1db954;
      border-radius: inherit;
      transition: width 0.1s ease;
      position: relative;
    }

    .progress-fill::after {
      content: '';
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 2px;
      background: #ffffff;
      border-radius: 1px;
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .progress-bar-container:hover .progress-fill::after {
      opacity: 1;
    }

    .progress-handle {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 12px;
      height: 12px;
      background: #ffffff;
      border-radius: 50%;
      opacity: 0;
      transition: opacity 0.2s ease;
      cursor: grab;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .progress-handle:active {
      cursor: grabbing;
    }

    .progress-bar-container:hover .progress-handle {
      opacity: 1;
    }

    .loading-indicator {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      overflow: hidden;
      border-radius: inherit;
    }

    .loading-bar {
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(29, 185, 84, 0.3) 50%,
        transparent 100%
      );
      animation: loading-slide 1.5s ease-in-out infinite;
      transform: translateX(-100%);
    }

    @keyframes loading-slide {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(200%);
      }
    }

    /* Mobile responsive */
    @media (max-width: 768px) {
      .progress-container {
        gap: 8px;
      }

      .time-display {
        font-size: 10px;
        min-width: 35px;
      }

      .progress-bar-container {
        height: 16px;
      }

      .progress-handle {
        width: 16px;
        height: 16px;
        opacity: 1; /* Always visible on mobile */
      }
    }

    /* High contrast mode support */
    @media (prefers-contrast: high) {
      .progress-track {
        background: #000000;
        border: 1px solid #ffffff;
      }

      .progress-fill {
        background: #ffffff;
      }
    }

    /* Reduced motion support */
    @media (prefers-reduced-motion: reduce) {
      .progress-fill,
      .progress-handle,
      .progress-bar-container {
        transition: none;
      }

      .loading-bar {
        animation: none;
        background: rgba(29, 185, 84, 0.3);
      }
    }
  `]
})
export class PlayerProgressOptimizedComponent {
  @Input() currentTime = 0;
  @Input() duration = 0;
  @Input() isLoading = false;

  @Output() seek = new EventEmitter<number>();

  private isDragging = false;

  get progressPercentage(): number {
    if (this.duration === 0) return 0;
    return Math.min(100, (this.currentTime / this.duration) * 100);
  }

  formatTime(seconds: number): string {
    if (!seconds || seconds < 0) return '0:00';
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  onProgressClick(event: MouseEvent): void {
    if (this.duration === 0) return;
    
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * this.duration;
    
    this.seek.emit(Math.max(0, Math.min(this.duration, newTime)));
  }

  onKeyDown(event: KeyboardEvent): void {
    if (this.duration === 0) return;

    let newTime = this.currentTime;
    const step = this.duration * 0.05; // 5% steps

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        newTime = Math.max(0, this.currentTime - step);
        break;
      case 'ArrowRight':
        event.preventDefault();
        newTime = Math.min(this.duration, this.currentTime + step);
        break;
      case 'Home':
        event.preventDefault();
        newTime = 0;
        break;
      case 'End':
        event.preventDefault();
        newTime = this.duration;
        break;
      default:
        return;
    }

    this.seek.emit(newTime);
  }

  startDrag(event: MouseEvent | TouchEvent): void {
    event.preventDefault();
    this.isDragging = true;

    const mouseMoveHandler = (e: MouseEvent | TouchEvent) => {
      if (!this.isDragging) return;
      
      const clientX = 'clientX' in e ? e.clientX : e.touches[0].clientX;
      const rect = (event.target as HTMLElement).parentElement!.getBoundingClientRect();
      const clickX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, clickX / rect.width));
      const newTime = percentage * this.duration;
      
      this.seek.emit(newTime);
    };

    const mouseUpHandler = () => {
      this.isDragging = false;
      document.removeEventListener('mousemove', mouseMoveHandler);
      document.removeEventListener('mouseup', mouseUpHandler);
      document.removeEventListener('touchmove', mouseMoveHandler);
      document.removeEventListener('touchend', mouseUpHandler);
    };

    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
    document.addEventListener('touchmove', mouseMoveHandler);
    document.addEventListener('touchend', mouseUpHandler);
  }
}