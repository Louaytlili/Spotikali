import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ViewChild, ElementRef, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBarInputs, ProgressBarOutputs } from '../../core/models/player-angular.types';

@Component({
  selector: 'app-progress-bar-enhanced',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full" [class.mb-2]="!compact">
      <!-- Time Display (Desktop) -->
      <div *ngIf="!compact" class="flex items-center justify-between text-xs text-gray-400 mb-2">
        <span>{{ formatTime(currentTime) }}</span>
        <span>{{ formatTime(duration) }}</span>
      </div>

      <!-- Progress Bar Container -->
      <div 
        #progressContainer
        class="relative group cursor-pointer"
        (mousedown)="onMouseDown($event)"
        (mousemove)="onMouseMove($event)"
        (mouseleave)="onMouseLeave()"
        role="slider"
        [attr.aria-valuemin]="0"
        [attr.aria-valuemax]="duration"
        [attr.aria-valuenow]="currentTime"
        [attr.aria-label]="'Progress: ' + formatTime(currentTime) + ' of ' + formatTime(duration)"
        tabindex="0"
        (keydown)="onKeyDown($event)"
      >
        <!-- Background Track -->
        <div class="w-full bg-gray-600 rounded-full transition-all duration-200 ease-out"
             [class.h-1]="compact"
             [class.h-2]="!compact"
             [class.group-hover:h-2]="compact">
          
          <!-- Buffered Progress -->
          <div 
            class="absolute top-0 left-0 bg-gray-500 rounded-full transition-all duration-300 ease-out"
            [class.h-1]="compact"
            [class.h-2]="!compact"
            [class.group-hover:h-2]="compact"
            [style.width.%]="bufferedPercentage">
          </div>
          
          <!-- Current Progress -->
          <div 
            class="relative bg-white rounded-full transition-all duration-200 ease-out"
            [class.h-1]="compact"
            [class.h-2]="!compact"
            [class.group-hover:h-2]="compact"
            [style.width.%]="progressPercentage">
            
            <!-- Progress Thumb -->
            <div 
              class="absolute -top-1 -right-2 w-4 h-4 bg-white rounded-full shadow-lg 
                     transition-all duration-200 ease-out transform scale-0 group-hover:scale-100"
              [class.scale-100]="isDragging"
              [class.shadow-xl]="isDragging">
            </div>
          </div>
        </div>

        <!-- Hover Tooltip -->
        <div 
          *ngIf="showTooltip"
          class="absolute -top-8 transform -translate-x-1/2 bg-gray-800 text-white text-xs 
                 px-2 py-1 rounded pointer-events-none z-10 transition-opacity duration-200"
          [style.left.px]="tooltipPosition"
          [style.opacity]="showTooltip ? 1 : 0">
          {{ formatTime(hoverTime) }}
        </div>
      </div>

      <!-- Time Display (Mobile Compact) -->
      <div *ngIf="compact" class="flex items-center justify-between text-xs text-gray-400 mt-1">
        <span>{{ formatTime(currentTime) }}</span>
        <span>{{ formatTime(duration) }}</span>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .progress-container:focus {
      outline: 2px solid rgb(34 197 94 / 0.5);
      outline-offset: 2px;
    }
  `]
})
export class ProgressBarEnhancedComponent implements ProgressBarInputs, OnDestroy {
  @ViewChild('progressContainer', { static: true }) progressContainer!: ElementRef<HTMLDivElement>;

  @Input() currentTime = 0;
  @Input() duration = 0;
  @Input() bufferedTime = 0;
  @Input() compact = false;
  @Input() disabled = false;

  @Output() seek = new EventEmitter<number>();

  isDragging = false;
  showTooltip = false;
  tooltipPosition = 0;
  hoverTime = 0;

  get progressPercentage(): number {
    if (!this.duration) return 0;
    return Math.min(100, (this.currentTime / this.duration) * 100);
  }

  get bufferedPercentage(): number {
    if (!this.duration) return 0;
    return Math.min(100, (this.bufferedTime / this.duration) * 100);
  }

  @HostListener('document:mousemove', ['$event'])
  onDocumentMouseMove(event: MouseEvent): void {
    if (this.isDragging) {
      this.handleSeek(event);
    }
  }

  @HostListener('document:mouseup', ['$event'])
  onDocumentMouseUp(event: MouseEvent): void {
    if (this.isDragging) {
      this.isDragging = false;
      this.hideTooltip();
    }
  }

  ngOnDestroy(): void {
    // Cleanup is handled by HostListener decorators
  }

  onMouseDown(event: MouseEvent): void {
    if (this.disabled) return;
    
    event.preventDefault();
    this.isDragging = true;
    this.handleSeek(event);
  }

  onMouseMove(event: MouseEvent): void {
    if (this.disabled) return;
    
    this.updateTooltip(event);
  }

  onMouseLeave(): void {
    this.hideTooltip();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (this.disabled) return;

    let newTime = this.currentTime;
    const step = this.duration * 0.01; // 1% of duration

    switch (event.key) {
      case 'ArrowLeft':
        newTime = Math.max(0, this.currentTime - step);
        break;
      case 'ArrowRight':
        newTime = Math.min(this.duration, this.currentTime + step);
        break;
      case 'Home':
        newTime = 0;
        break;
      case 'End':
        newTime = this.duration;
        break;
      default:
        return;
    }

    event.preventDefault();
    this.seek.emit(newTime);
  }

  private handleSeek(event: MouseEvent): void {
    const rect = this.progressContainer.nativeElement.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const newTime = percentage * this.duration;
    
    this.seek.emit(newTime);
  }

  private updateTooltip(event: MouseEvent): void {
    const rect = this.progressContainer.nativeElement.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    
    this.hoverTime = percentage * this.duration;
    this.tooltipPosition = event.clientX - rect.left;
    this.showTooltip = true;
  }

  hideTooltip(): void {
    this.showTooltip = false;
  }

  formatTime(seconds: number): string {
    if (!seconds || !isFinite(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}
