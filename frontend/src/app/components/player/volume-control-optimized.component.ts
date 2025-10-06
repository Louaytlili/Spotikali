import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-volume-control',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="volume-container">
      <button 
        class="volume-button"
        [attr.aria-label]="volumeButtonLabel"
        [attr.aria-pressed]="isMuted"
        (click)="toggleMute()"
        type="button">
        
        <!-- Volume icons with proper accessibility -->
        <svg *ngIf="!isMuted && volume > 66" 
             class="volume-icon" 
             viewBox="0 0 24 24" 
             fill="currentColor"
             aria-hidden="true">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
        </svg>
        
        <svg *ngIf="!isMuted && volume > 33 && volume <= 66" 
             class="volume-icon" 
             viewBox="0 0 24 24" 
             fill="currentColor"
             aria-hidden="true">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
        </svg>
        
        <svg *ngIf="!isMuted && volume > 0 && volume <= 33" 
             class="volume-icon" 
             viewBox="0 0 24 24" 
             fill="currentColor"
             aria-hidden="true">
          <path d="M3 9v6h4l5 5V4L7 9H3z"/>
        </svg>
        
        <svg *ngIf="isMuted || volume === 0" 
             class="volume-icon muted" 
             viewBox="0 0 24 24" 
             fill="currentColor"
             aria-hidden="true">
          <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
        </svg>
      </button>

      <div class="volume-slider-container"
           [class.expanded]="isExpanded"
           (mouseenter)="expandSlider()"
           (mouseleave)="collapseSlider()">
        
        <div class="volume-slider"
             role="slider"
             [attr.aria-label]="'Volume control'"
             [attr.aria-valuemin]="0"
             [attr.aria-valuemax]="100"
             [attr.aria-valuenow]="volume"
             [attr.aria-valuetext]="volume + '%'"
             tabindex="0"
             (click)="onSliderClick($event)"
             (keydown)="onKeyDown($event)">
          
          <div class="volume-track">
            <div class="volume-fill" 
                 [style.width.%]="volume">
            </div>
            <div class="volume-handle" 
                 [style.left.%]="volume"
                 (mousedown)="startDrag($event)"
                 (touchstart)="startDrag($event)">
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .volume-container {
      display: flex;
      align-items: center;
      gap: 8px;
      position: relative;
    }

    .volume-button {
      background: none;
      border: none;
      color: #b3b3b3;
      cursor: pointer;
      padding: 8px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      position: relative;
    }

    .volume-button:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      transform: scale(1.1);
    }

    .volume-button:focus {
      outline: 2px solid #1db954;
      outline-offset: 2px;
    }

    .volume-button:active {
      transform: scale(0.95);
    }

    .volume-icon {
      width: 16px;
      height: 16px;
      transition: color 0.2s ease;
    }

    .volume-icon.muted {
      color: #f87171;
    }

    .volume-slider-container {
      width: 0;
      overflow: hidden;
      transition: width 0.3s ease;
      height: 32px;
      display: flex;
      align-items: center;
    }

    .volume-slider-container.expanded {
      width: 93px;
    }

    .volume-slider {
      width: 93px;
      height: 12px;
      cursor: pointer;
      position: relative;
      display: flex;
      align-items: center;
      border-radius: 6px;
      transition: all 0.2s ease;
    }

    .volume-slider:hover {
      transform: scaleY(1.2);
    }

    .volume-slider:focus {
      outline: 2px solid #1db954;
      outline-offset: 2px;
    }

    .volume-track {
      width: 100%;
      height: 4px;
      background: #404040;
      border-radius: 2px;
      position: relative;
      overflow: hidden;
    }

    .volume-slider:hover .volume-track {
      height: 6px;
      border-radius: 3px;
    }

    .volume-fill {
      height: 100%;
      background: #1db954;
      border-radius: inherit;
      transition: width 0.1s ease;
      position: relative;
    }

    .volume-fill::after {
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

    .volume-slider:hover .volume-fill::after {
      opacity: 1;
    }

    .volume-handle {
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

    .volume-handle:active {
      cursor: grabbing;
    }

    .volume-slider:hover .volume-handle {
      opacity: 1;
    }

    /* Mobile responsive */
    @media (max-width: 768px) {
      .volume-slider-container {
        display: none; /* Hide slider on mobile, show only mute button */
      }

      .volume-button {
        padding: 12px;
      }

      .volume-icon {
        width: 20px;
        height: 20px;
      }
    }

    /* Tablet responsive */
    @media (min-width: 769px) and (max-width: 1024px) {
      .volume-slider-container.expanded {
        width: 70px;
      }

      .volume-slider {
        width: 70px;
      }
    }

    /* High contrast mode support */
    @media (prefers-contrast: high) {
      .volume-track {
        background: #000000;
        border: 1px solid #ffffff;
      }

      .volume-fill {
        background: #ffffff;
      }

      .volume-button {
        border: 1px solid #ffffff;
      }
    }

    /* Reduced motion support */
    @media (prefers-reduced-motion: reduce) {
      .volume-fill,
      .volume-handle,
      .volume-slider,
      .volume-slider-container,
      .volume-button {
        transition: none;
      }
    }

    /* Focus styles for keyboard navigation */
    .volume-button:focus-visible {
      outline: 2px solid #1db954;
      outline-offset: 2px;
    }

    .volume-slider:focus-visible {
      outline: 2px solid #1db954;
      outline-offset: 2px;
    }
  `]
})
export class VolumeControlOptimizedComponent {
  @Input() volume = 50;
  @Input() isMuted = false;

  @Output() volumeChange = new EventEmitter<number>();
  @Output() muteToggle = new EventEmitter<boolean>();

  isExpanded = false;
  private isDragging = false;
  private expandTimeout?: number;

  get volumeButtonLabel(): string {
    if (this.isMuted || this.volume === 0) {
      return 'Unmute';
    }
    return `Mute (Volume: ${this.volume}%)`;
  }

  expandSlider(): void {
    if (this.expandTimeout) {
      clearTimeout(this.expandTimeout);
    }
    this.isExpanded = true;
  }

  collapseSlider(): void {
    if (this.isDragging) return;
    
    this.expandTimeout = window.setTimeout(() => {
      this.isExpanded = false;
    }, 1000);
  }

  toggleMute(): void {
    this.muteToggle.emit(!this.isMuted);
  }

  onSliderClick(event: MouseEvent): void {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
    
    this.volumeChange.emit(Math.round(percentage));
  }

  onKeyDown(event: KeyboardEvent): void {
    let newVolume = this.volume;
    const step = 5; // 5% steps

    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        event.preventDefault();
        newVolume = Math.max(0, this.volume - step);
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        event.preventDefault();
        newVolume = Math.min(100, this.volume + step);
        break;
      case 'Home':
        event.preventDefault();
        newVolume = 0;
        break;
      case 'End':
        event.preventDefault();
        newVolume = 100;
        break;
      case ' ':
      case 'Enter':
        event.preventDefault();
        this.toggleMute();
        return;
      default:
        return;
    }

    this.volumeChange.emit(newVolume);
  }

  startDrag(event: MouseEvent | TouchEvent): void {
    event.preventDefault();
    this.isDragging = true;

    const mouseMoveHandler = (e: MouseEvent | TouchEvent) => {
      if (!this.isDragging) return;
      
      const clientX = 'clientX' in e ? e.clientX : e.touches[0].clientX;
      const rect = (event.target as HTMLElement).parentElement!.getBoundingClientRect();
      const clickX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
      
      this.volumeChange.emit(Math.round(percentage));
    };

    const mouseUpHandler = () => {
      this.isDragging = false;
      document.removeEventListener('mousemove', mouseMoveHandler);
      document.removeEventListener('mouseup', mouseUpHandler);
      document.removeEventListener('touchmove', mouseMoveHandler);
      document.removeEventListener('touchend', mouseUpHandler);
      
      // Allow collapse after drag ends
      this.collapseSlider();
    };

    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
    document.addEventListener('touchmove', mouseMoveHandler);
    document.addEventListener('touchend', mouseUpHandler);
  }
}