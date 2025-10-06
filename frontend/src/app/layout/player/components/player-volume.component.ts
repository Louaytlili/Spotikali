import { Component, Input, Output, EventEmitter, ElementRef, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-player-volume',
  imports: [CommonModule],
  template: `
    <div class="volume-control-elite flex items-center gap-3">
      <!-- Volume Icon Button -->
      <button class="volume-icon-btn p-2 rounded-full transition-all duration-300 ease-out
                     text-gray-400 hover:text-white hover:bg-white/10
                     hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50"
              (click)="toggleMute()"
              (mouseenter)="onIconHover()">
        
        <!-- Volume High Icon -->
        <svg *ngIf="volume > 66 && !isMuted" width="16" height="16" viewBox="0 0 24 24" 
             class="transition-transform duration-300">
          <path fill="currentColor" d="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.85 14,18.71V20.77C18.01,19.86 21,16.28 21,12C21,7.72 18.01,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/>
        </svg>
        
        <!-- Volume Medium Icon -->
        <svg *ngIf="volume > 33 && volume <= 66 && !isMuted" width="16" height="16" viewBox="0 0 24 24" 
             class="transition-transform duration-300">
          <path fill="currentColor" d="M5,9V15H9L14,20V4L9,9M18.5,12C18.5,10.23 17.5,8.71 16,7.97V16C17.5,15.29 18.5,13.76 18.5,12Z"/>
        </svg>
        
        <!-- Volume Low Icon -->
        <svg *ngIf="volume > 0 && volume <= 33 && !isMuted" width="16" height="16" viewBox="0 0 24 24" 
             class="transition-transform duration-300">
          <path fill="currentColor" d="M5,9V15H9L14,20V4L9,9"/>
        </svg>
        
        <!-- Volume Muted Icon -->
        <svg *ngIf="volume === 0 || isMuted" width="16" height="16" viewBox="0 0 24 24" 
             class="transition-transform duration-300 text-red-400">
          <path fill="currentColor" d="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z"/>
        </svg>
      </button>

      <!-- Volume Slider -->
      <div class="volume-slider-container relative group">
        <div #volumeSlider 
             class="volume-slider w-20 h-6 cursor-pointer flex items-center relative" 
             (click)="onVolumeChange($event)"
             (mouseenter)="onSliderHover()"
             (mouseleave)="onSliderLeave()"
             (mousemove)="onSliderMouseMove($event)">
          
          <!-- Background track -->
          <div class="volume-track h-1 bg-white/15 rounded-full w-full 
                      transition-all duration-300 group-hover:h-1.5 relative overflow-hidden">
            
            <!-- Shimmer background effect -->
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent 
                        -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            
            <!-- Volume fill -->
            <div class="volume-fill h-full bg-gradient-to-r from-green-500 to-green-400 
                        rounded-full transition-all duration-150 ease-out relative"
                 [style.width.%]="isMuted ? 0 : volume">
              
              <!-- Fill glow effect -->
              <div class="absolute inset-0 bg-green-400/50 rounded-full blur-sm"></div>
            </div>
            
            <!-- Hover preview -->
            <div *ngIf="hoverPosition >= 0" 
                 class="absolute top-0 h-full w-0.5 bg-white/60 rounded-full"
                 [style.left.%]="hoverPosition"></div>
          </div>
          
          <!-- Volume handle -->
          <div class="volume-handle absolute w-3 h-3 bg-white rounded-full shadow-lg 
                      opacity-0 group-hover:opacity-100 transition-all duration-200 ease-out
                      transform -translate-y-0.5 -translate-x-1.5 pointer-events-none
                      group-hover:shadow-xl group-hover:shadow-green-500/40"
               [style.left.%]="isMuted ? 0 : volume">
            
            <!-- Handle glow -->
            <div class="absolute inset-0 bg-green-400/40 rounded-full animate-ping 
                        opacity-0 group-active:opacity-100"></div>
          </div>
          
          <!-- Volume tooltip -->
          <div *ngIf="showVolumeTooltip" 
               class="absolute -top-10 bg-black/80 text-white text-xs px-2 py-1 rounded 
                      transition-all duration-200 ease-out transform -translate-x-1/2
                      backdrop-blur-sm border border-green-500/20"
               [style.left.%]="hoverPosition >= 0 ? hoverPosition : volume">
            {{ this.roundToInt(hoverPosition >= 0 ? hoverPosition : volume) }}%
            
            <!-- Tooltip arrow -->
            <div class="absolute top-full left-1/2 transform -translate-x-1/2 
                        border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
          </div>
        </div>
      </div>

      <!-- Queue Button -->
      <button class="queue-btn p-2 rounded-full transition-all duration-300 ease-out
                     text-gray-400 hover:text-white hover:bg-white/10
                     hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50"
              (click)="onQueueToggle()"
              (mouseenter)="onQueueHover()">
        <svg width="16" height="16" viewBox="0 0 24 24" class="transition-transform duration-300">
          <path fill="currentColor" d="M15,6H3V8H15V6M15,10H3V12H15V10M3,16H11V14H3V16M17,6V14.18C16.69,14.07 16.35,14 16,14A3,3 0 0,0 13,17A3,3 0 0,0 16,20A3,3 0 0,0 19,17V8H22V6H17Z"/>
        </svg>
      </button>

      <!-- Device/Cast Button -->
      <button class="device-btn p-2 rounded-full transition-all duration-300 ease-out
                     text-gray-400 hover:text-white hover:bg-white/10
                     hover:shadow-lg hover:shadow-green-500/20
                     transform hover:scale-110 active:scale-95 
                     focus:outline-none focus:ring-2 focus:ring-green-500/50"
              (click)="onDeviceSelect()"
              (mouseenter)="onDeviceHover()">
        <svg width="16" height="16" viewBox="0 0 24 24" class="transition-transform duration-300">
          <path fill="currentColor" d="M6,22H18L12,16M21,3H3C1.89,3 1,3.89 1,5V17C1,18.11 1.89,19 3,19H21C22.11,19 23,18.11 23,17V5C23,3.89 22.11,3 21,3M21,17H3V5H21V17Z"/>
        </svg>
      </button>
    </div>
  `,
  styles: [`
    .volume-fill {
      box-shadow: 
        0 0 6px rgba(34, 197, 94, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }
    
    .volume-track {
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    
    .volume-slider-container:active .volume-handle {
      transform: scale(1.3) translateY(-2px) translateX(-6px);
    }
    
    .volume-icon-btn:hover svg {
      filter: drop-shadow(0 0 4px rgba(34, 197, 94, 0.3));
    }
  `]
})
export class PlayerVolumeComponent {
  @Input() volume = 75;
  @Input() isMuted = false;
  
  @Output() volumeChange = new EventEmitter<number>();
  @Output() muteToggle = new EventEmitter<void>();
  @Output() queueToggle = new EventEmitter<void>();
  @Output() deviceSelect = new EventEmitter<void>();
  
  @ViewChild('volumeSlider') volumeSlider!: ElementRef;
  
  hoverPosition = -1;
  showVolumeTooltip = false;
  isDragging = false;

  onVolumeChange(event: MouseEvent) {
    const rect = this.volumeSlider.nativeElement.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    this.volumeChange.emit(percentage);
  }

  toggleMute() {
    this.muteToggle.emit();
  }

  onQueueToggle() {
    this.queueToggle.emit();
  }

  onDeviceSelect() {
    this.deviceSelect.emit();
  }

  onSliderHover() {
    this.showVolumeTooltip = true;
  }

  onSliderLeave() {
    this.showVolumeTooltip = false;
    this.hoverPosition = -1;
  }

  onSliderMouseMove(event: MouseEvent) {
    if (!this.showVolumeTooltip) return;
    
    const rect = this.volumeSlider.nativeElement.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    this.hoverPosition = percentage;
  }

  onIconHover() {
    // Icon hover effect
  }

  onQueueHover() {
    // Queue button hover effect
  }

  onDeviceHover() {
    // Device button hover effect
  }

  @HostListener('window:mouseup')
  onMouseUp() {
    this.isDragging = false;
  }

  @HostListener('window:mousemove', ['$event'])
  onWindowMouseMove(event: MouseEvent) {
    if (!this.isDragging) return;
    this.onVolumeChange(event);
  }

  roundToInt(value: number): number {
    return Math.round(value);
  }
}
