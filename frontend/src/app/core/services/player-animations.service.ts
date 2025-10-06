import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface AnimationState {
  isPlaying: boolean;
  visualizerActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PlayerAnimationsService {
  private readonly isBrowser: boolean;
  private animationState = signal<AnimationState>({
    isPlaying: false,
    visualizerActive: false
  });

  constructor() {
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  }

  // Computed properties
  readonly state = computed(() => this.animationState());
  readonly isPlaying = computed(() => this.state().isPlaying);

  // Animation methods
  triggerHoverAnimation(element: HTMLElement): void {
    if (!this.isBrowser) return;
    
    element.classList.add('hover-scale');
    element.addEventListener('mouseleave', () => {
      element.classList.remove('hover-scale');
    }, { once: true });
  }

  triggerClickAnimation(element: HTMLElement): void {
    if (!this.isBrowser) return;
    
    element.classList.add('click-scale');
    setTimeout(() => {
      element.classList.remove('click-scale');
    }, 200);
  }

  enableVisualizerMode(): void {
    this.animationState.update(state => ({
      ...state,
      visualizerActive: true
    }));
  }

  disableVisualizerMode(): void {
    this.animationState.update(state => ({
      ...state,
      visualizerActive: false
    }));
  }

  destroy(): void {
    // Cleanup placeholder
  }
}
