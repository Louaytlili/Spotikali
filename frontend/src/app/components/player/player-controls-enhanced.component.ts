import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerControlsInputs, PlayerControlsOutputs, RepeatMode } from '../../core/models/player-angular.types';

@Component({
  selector: 'app-player-controls-enhanced',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center justify-center gap-2 sm:gap-4 px-2">
      <!-- Shuffle Button -->
      <button
        (click)="onShuffle()"
        [disabled]="disabled"
        [class]="getShuffleButtonClass()"
        [attr.aria-label]="shuffleMode ? 'Disable shuffle' : 'Enable shuffle'"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M16 3h5v5l-2.5-2.5L16 8V3zM3 6h2.5l9 9L16 14l-9-9H3v1zM21 11v6h-6l1.5-1.5L21 17v-6z"/>
        </svg>
      </button>

      <!-- Previous Button -->
      <button
        (click)="onPrevious()"
        [disabled]="disabled"
        class="flex-shrink-0 p-2 rounded-full text-gray-400 transition-all duration-200 ease-out
               hover:text-white hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
               focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900"
        aria-label="Previous track"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6l-8.5 6z"/>
        </svg>
      </button>

      <!-- Play/Pause Button -->
      <button
        (click)="onPlayPause()"
        [disabled]="disabled || isLoading"
        [class]="getPlayButtonClass()"
        [attr.aria-label]="getPlayButtonLabel()"
      >
        <ng-container *ngIf="isLoading">
          <svg width="24" height="24" viewBox="0 0 24 24" class="animate-spin">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="31.416" stroke-dashoffset="31.416" opacity="0.3"/>
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="31.416" stroke-dashoffset="23.562" stroke-linecap="round"/>
          </svg>
        </ng-container>
        
        <ng-container *ngIf="!isLoading && !isPlaying">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </ng-container>
        
        <ng-container *ngIf="!isLoading && isPlaying">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        </ng-container>
      </button>

      <!-- Next Button -->
      <button
        (click)="onNext()"
        [disabled]="disabled"
        class="flex-shrink-0 p-2 rounded-full text-gray-400 transition-all duration-200 ease-out
               hover:text-white hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
               focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900"
        aria-label="Next track"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 18h2V6h-2v12zM6 18l8.5-6L6 6v12z"/>
        </svg>
      </button>

      <!-- Repeat Button -->
      <button
        (click)="onRepeat()"
        [disabled]="disabled"
        [class]="getRepeatButtonClass()"
        [attr.aria-label]="'Repeat: ' + repeatMode"
      >
        <ng-container *ngIf="repeatMode !== 'one'">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 1l4 4-4 4"/>
            <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <path d="M7 23l-4-4 4-4"/>
            <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
          </svg>
        </ng-container>
        
        <ng-container *ngIf="repeatMode === 'one'">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 1l4 4-4 4"/>
            <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <path d="M7 23l-4-4 4-4"/>
            <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
            <path d="M11 10v4l3 3"/>
          </svg>
          <span class="absolute -top-1 -right-1 text-xs font-bold bg-green-500 text-black rounded-full w-4 h-4 flex items-center justify-center">1</span>
        </ng-container>
      </button>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .animate-spin {
      animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    button {
      position: relative;
    }
  `]
})
export class PlayerControlsEnhancedComponent implements PlayerControlsInputs {
  @Input() isPlaying = false;
  @Input() isLoading = false;
  @Input() shuffleMode = false;
  @Input() repeatMode: RepeatMode = 'none';
  @Input() compact = false;
  @Input() disabled = false;

  @Output() playPause = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() shuffle = new EventEmitter<void>();
  @Output() repeat = new EventEmitter<void>();

  onPlayPause(): void {
    if (!this.disabled && !this.isLoading) {
      this.playPause.emit();
    }
  }

  onNext(): void {
    if (!this.disabled) {
      this.next.emit();
    }
  }

  onPrevious(): void {
    if (!this.disabled) {
      this.previous.emit();
    }
  }

  onShuffle(): void {
    if (!this.disabled) {
      this.shuffle.emit();
    }
  }

  onRepeat(): void {
    if (!this.disabled) {
      this.repeat.emit();
    }
  }

  getShuffleButtonClass(): string {
    const baseClasses = `
      flex-shrink-0 p-2 rounded-full transition-all duration-200 ease-out
      hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
      focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
    `;
    
    const stateClasses = this.shuffleMode
      ? 'text-green-400 bg-white/5'
      : 'text-gray-400 hover:text-white';
    
    return `${baseClasses} ${stateClasses}`;
  }

  getPlayButtonClass(): string {
    return `
      flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-black
      flex items-center justify-center transition-all duration-200 ease-out
      hover:scale-105 hover:bg-gray-100 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
      focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900
      shadow-lg hover:shadow-xl
    `;
  }

  getPlayButtonLabel(): string {
    if (this.isLoading) return 'Loading';
    return this.isPlaying ? 'Pause' : 'Play';
  }

  getRepeatButtonClass(): string {
    const baseClasses = `
      flex-shrink-0 p-2 rounded-full transition-all duration-200 ease-out
      hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
      focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
    `;
    
    const stateClasses = this.repeatMode !== 'none'
      ? 'text-green-400 bg-white/5'
      : 'text-gray-400 hover:text-white';
    
    return `${baseClasses} ${stateClasses}`;
  }
}
