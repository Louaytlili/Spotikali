import { Component, Input, Output, EventEmitter, ElementRef, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ProgressInfo {
  current: number;
  duration: number;
  percentage: number;
}

@Component({
  standalone: true,
  selector: 'app-player-progress',
  imports: [CommonModule],
  template: `
    <div class="progress-container flex items-center gap-3 w-full max-w-lg">
      <!-- Current Time -->
      <span class="time text-xs text-gray-400 min-w-[42px] text-center font-mono tracking-wide">
        {{ formatTime(progress.current) }}
      </span>
      
      <!-- Progress Bar -->
      <div #progressContainer 
           class="progress-bar-container flex-1 h-6 cursor-pointer flex items-center group relative" 
           (click)="onSeek($event)"
           (mouseenter)="onHover()"
           (mouseleave)="onHoverEnd()"
           (mousemove)="onMouseMove($event)">
        
        <!-- Background track -->
        <div class="progress-track relative h-1 bg-white/15 rounded-full w-full 
                    transition-all duration-300 group-hover:h-1.5 overflow-hidden">
          
          <!-- Animated background shimmer -->
          <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent 
                      -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <!-- Progress fill with gradient -->
          <div class="progress-fill h-full bg-gradient-to-r from-green-500 to-green-400 
                      rounded-full transition-all duration-150 ease-out relative overflow-hidden"
               [style.width.%]="progress.percentage">
            
            <!-- Shimmer effect on progress -->
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent 
                        w-6 -translate-x-6 animate-pulse" 
                 [class.animate-pulse]="isPlaying"></div>
            
            <!-- Glow effect -->
            <div class="absolute inset-0 bg-green-400/50 rounded-full blur-sm"></div>
          </div>
          
          <!-- Hover preview -->
          <div *ngIf="hoverPosition >= 0" 
               class="absolute top-0 h-full w-1 bg-white/60 rounded-full transition-opacity duration-200"
               [style.left.%]="hoverPosition"></div>
        </div>
        
        <!-- Progress handle -->
        <div class="progress-handle absolute w-3 h-3 bg-white rounded-full shadow-lg 
                    opacity-0 group-hover:opacity-100 transition-all duration-200 ease-out
                    transform -translate-y-0.5 -translate-x-1.5 pointer-events-none
                    group-hover:shadow-xl group-hover:shadow-green-500/40"
             [style.left.%]="progress.percentage">
          
          <!-- Handle inner glow -->
          <div class="absolute inset-0 bg-green-400/40 rounded-full animate-ping 
                      opacity-0 group-active:opacity-100"></div>
        </div>
        
        <!-- Hover tooltip -->
        <div *ngIf="showTooltip && hoverTime >= 0" 
             class="absolute -top-10 bg-black/80 text-white text-xs px-2 py-1 rounded 
                    transition-all duration-200 ease-out transform -translate-x-1/2
                    backdrop-blur-sm border border-green-500/20"
             [style.left.%]="hoverPosition">
          {{ formatTime(hoverTime) }}
          
          <!-- Tooltip arrow -->
          <div class="absolute top-full left-1/2 transform -translate-x-1/2 
                      border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
        </div>
      </div>
      
      <!-- Duration Time -->
      <span class="time text-xs text-gray-400 min-w-[42px] text-center font-mono tracking-wide">
        {{ formatTime(progress.duration) }}
      </span>
    </div>
  `,
  styles: [`
    .progress-bar-container:active .progress-handle {
      transform: scale(1.3) translateY(-2px) translateX(-6px);
    }
    
    .progress-fill {
      box-shadow: 
        0 0 8px rgba(34, 197, 94, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }
    
    .progress-track {
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    
    @keyframes progressShimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(400%); }
    }
    
    .group:hover .progress-fill::before {
      animation: progressShimmer 2s ease-in-out infinite;
    }
  `]
})
export class PlayerProgressComponent {
  @Input() progress: ProgressInfo = { current: 0, duration: 0, percentage: 0 };
  @Input() isPlaying = false;
  
  @Output() seek = new EventEmitter<number>();
  
  @ViewChild('progressContainer') progressContainer!: ElementRef;
  
  hoverPosition = -1;
  hoverTime = -1;
  showTooltip = false;
  isDragging = false;

  onSeek(event: MouseEvent) {
    const rect = this.progressContainer.nativeElement.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const seekTime = (percentage / 100) * this.progress.duration;
    this.seek.emit(seekTime);
  }

  onHover() {
    this.showTooltip = true;
  }

  onHoverEnd() {
    this.showTooltip = false;
    this.hoverPosition = -1;
    this.hoverTime = -1;
  }

  onMouseMove(event: MouseEvent) {
    if (!this.showTooltip) return;
    
    const rect = this.progressContainer.nativeElement.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    
    this.hoverPosition = percentage;
    this.hoverTime = (percentage / 100) * this.progress.duration;
  }

  @HostListener('window:mouseup')
  onMouseUp() {
    this.isDragging = false;
  }

  @HostListener('window:mousemove', ['$event'])
  onWindowMouseMove(event: MouseEvent) {
    if (!this.isDragging) return;
    this.onSeek(event);
  }

  formatTime(seconds: number): string {
    if (!seconds || seconds < 0) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}
