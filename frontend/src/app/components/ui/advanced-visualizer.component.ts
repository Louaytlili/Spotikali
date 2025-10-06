import { Component, ElementRef, ViewChild, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdvancedVisualizerService, VisualizerConfig } from '../../core/services/advanced-visualizer.service';
import { PlayerService } from '../../core/services/player.service';

@Component({
  selector: 'app-advanced-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="visualizer-container" 
         [class.fullscreen]="visualizerService.isFullScreen()"
         [class.active]="visualizerService.isVisualizerActive()">
      
      <!-- Visualizer Controls -->
      <div class="visualizer-controls" *ngIf="!visualizerService.isFullScreen()">
        <div class="mode-selector">
          <button 
            *ngFor="let mode of visualizerModes" 
            [class.active]="visualizerService.visualizerMode() === mode.value"
            (click)="setMode(mode.value)"
            class="mode-btn">
            <span class="mode-icon">{{ mode.icon }}</span>
            <span class="mode-label">{{ mode.label }}</span>
          </button>
        </div>
        
        <div class="visualizer-settings">
          <div class="setting-group">
            <label>Sensitivity</label>
            <input 
              type="range" 
              min="0.1" 
              max="2" 
              step="0.1" 
              [value]="config().sensitivity"
              (input)="updateSensitivity($event)"
              class="sensitivity-slider">
          </div>
          
          <div class="setting-group">
            <label>Smoothing</label>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1" 
              [value]="config().smoothing"
              (input)="updateSmoothing($event)"
              class="smoothing-slider">
          </div>
          
          <button 
            (click)="toggleFullScreen()" 
            class="fullscreen-btn">
            <span class="icon">⛶</span>
            Fullscreen
          </button>
        </div>
      </div>
      
      <!-- Main Visualizer Canvas -->
      <div class="canvas-container">
        <canvas 
          #visualizerCanvas
          id="main-visualizer"
          class="visualizer-canvas"
          [class.beat-pulse]="audioData().beats">
        </canvas>
        
        <!-- Audio Info Overlay -->
        <div class="audio-info" *ngIf="visualizerService.isVisualizerActive()">
          <div class="frequency-bars">
            <div class="freq-bar bass" [style.height.%]="audioData().bass * 100">
              <span>Bass</span>
            </div>
            <div class="freq-bar mid" [style.height.%]="audioData().mid * 100">
              <span>Mid</span>
            </div>
            <div class="freq-bar treble" [style.height.%]="audioData().treble * 100">
              <span>Treble</span>
            </div>
          </div>
          
          <div class="volume-indicator">
            <div class="volume-bar" [style.width.%]="audioData().volume * 100"></div>
            <span class="volume-text">{{ (audioData().volume * 100) | number:'1.0-0' }}%</span>
          </div>
        </div>
        
        <!-- Beat Detection Indicator -->
        <div class="beat-indicator" 
             [class.active]="audioData().beats"
             *ngIf="visualizerService.isVisualizerActive()">
          ♪
        </div>
      </div>
      
      <!-- Fullscreen Controls -->
      <div class="fullscreen-controls" *ngIf="visualizerService.isFullScreen()">
        <button (click)="toggleFullScreen()" class="exit-fullscreen">
          <span class="icon">✕</span>
          Exit Fullscreen
        </button>
        
        <div class="mode-switcher">
          <button 
            *ngFor="let mode of visualizerModes" 
            [class.active]="visualizerService.visualizerMode() === mode.value"
            (click)="setMode(mode.value)"
            class="mode-btn-fs">
            {{ mode.icon }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .visualizer-container {
      position: relative;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
      border-radius: 12px;
      overflow: hidden;
      transition: all 0.3s ease;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .visualizer-container.fullscreen {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 1000;
      border-radius: 0;
      background: #000;
    }
    
    .visualizer-container.active {
      box-shadow: 0 0 30px rgba(29, 185, 84, 0.3);
    }
    
    .visualizer-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .mode-selector {
      display: flex;
      gap: 8px;
    }
    
    .mode-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 8px 12px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      color: white;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 12px;
    }
    
    .mode-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: translateY(-2px);
    }
    
    .mode-btn.active {
      background: linear-gradient(135deg, #1db954, #1ed760);
      border-color: #1db954;
      box-shadow: 0 4px 12px rgba(29, 185, 84, 0.4);
    }
    
    .mode-icon {
      font-size: 16px;
    }
    
    .mode-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .visualizer-settings {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .setting-group {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    
    .setting-group label {
      font-size: 10px;
      color: #aaa;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .sensitivity-slider,
    .smoothing-slider {
      width: 80px;
      accent-color: #1db954;
    }
    
    .fullscreen-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      color: white;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 12px;
    }
    
    .fullscreen-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    .canvas-container {
      position: relative;
      min-height: 300px;
      height: 100%;
    }
    
    .visualizer-canvas {
      width: 100%;
      height: 100%;
      min-height: 300px;
      background: radial-gradient(circle at center, rgba(29, 185, 84, 0.1) 0%, transparent 70%);
      transition: filter 0.1s ease;
    }
    
    .visualizer-canvas.beat-pulse {
      filter: brightness(1.2) saturate(1.3);
    }
    
    .audio-info {
      position: absolute;
      top: 16px;
      left: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .frequency-bars {
      display: flex;
      gap: 8px;
      align-items: end;
    }
    
    .freq-bar {
      position: relative;
      width: 20px;
      max-height: 60px;
      background: linear-gradient(to top, transparent, currentColor);
      border-radius: 2px;
      transition: height 0.1s ease;
      min-height: 4px;
    }
    
    .freq-bar.bass { color: #ff6b6b; }
    .freq-bar.mid { color: #4ecdc4; }
    .freq-bar.treble { color: #45b7d1; }
    
    .freq-bar span {
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 8px;
      color: #aaa;
      text-transform: uppercase;
    }
    
    .volume-indicator {
      position: relative;
      width: 100px;
      height: 8px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 4px;
      overflow: hidden;
    }
    
    .volume-bar {
      height: 100%;
      background: linear-gradient(90deg, #1db954, #1ed760);
      border-radius: 4px;
      transition: width 0.1s ease;
    }
    
    .volume-text {
      position: absolute;
      top: -20px;
      font-size: 10px;
      color: #aaa;
    }
    
    .beat-indicator {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(29, 185, 84, 0.2);
      border: 2px solid rgba(29, 185, 84, 0.4);
      border-radius: 50%;
      color: #1db954;
      font-size: 20px;
      transition: all 0.1s ease;
      opacity: 0.5;
    }
    
    .beat-indicator.active {
      opacity: 1;
      transform: scale(1.2);
      background: rgba(29, 185, 84, 0.4);
      border-color: #1db954;
      box-shadow: 0 0 20px rgba(29, 185, 84, 0.6);
    }
    
    .fullscreen-controls {
      position: absolute;
      top: 20px;
      right: 20px;
      display: flex;
      gap: 12px;
      align-items: center;
    }
    
    .exit-fullscreen {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      color: white;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .exit-fullscreen:hover {
      background: rgba(255, 255, 255, 0.1);
    }
    
    .mode-switcher {
      display: flex;
      gap: 8px;
    }
    
    .mode-btn-fs {
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      color: white;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 18px;
    }
    
    .mode-btn-fs:hover {
      background: rgba(255, 255, 255, 0.1);
    }
    
    .mode-btn-fs.active {
      background: linear-gradient(135deg, #1db954, #1ed760);
      border-color: #1db954;
    }
    
    .icon {
      display: inline-block;
    }
    
    /* Mobile Responsive */
    @media (max-width: 768px) {
      .visualizer-controls {
        flex-direction: column;
        gap: 12px;
        align-items: stretch;
      }
      
      .mode-selector {
        justify-content: center;
      }
      
      .visualizer-settings {
        justify-content: space-between;
      }
      
      .fullscreen-controls {
        top: 10px;
        right: 10px;
        gap: 8px;
      }
    }
  `]
})
export class AdvancedVisualizerComponent implements OnInit, OnDestroy {
  @ViewChild('visualizerCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  
  visualizerService = inject(AdvancedVisualizerService);
  playerService = inject(PlayerService);
  
  // Component state
  config = this.visualizerService.visualizerConfig;
  audioData = this.visualizerService.currentAudioData;
  
  visualizerModes = [
    { value: 'bars' as const, label: 'Bars', icon: '📊' },
    { value: 'circular' as const, label: 'Circular', icon: '⭕' },
    { value: 'waveform' as const, label: 'Wave', icon: '〰️' },
    { value: 'particles' as const, label: 'Particles', icon: '✨' },
    { value: 'spiral' as const, label: 'Spiral', icon: '🌀' },
    { value: 'galaxy' as const, label: 'Galaxy', icon: '🌌' }
  ];
  
  ngOnInit(): void {
    // Connect to audio when component initializes
    const audioElement = this.playerService.getAudioElement();
    if (audioElement) {
      this.visualizerService.connectAudio(audioElement);
    }
    
    // Start visualizer when audio plays
    setTimeout(() => {
      this.visualizerService.startVisualizer('main-visualizer');
    }, 100);
  }
  
  ngOnDestroy(): void {
    this.visualizerService.stopVisualizer();
  }
  
  setMode(mode: VisualizerConfig['mode']): void {
    this.visualizerService.setMode(mode);
  }
  
  toggleFullScreen(): void {
    this.visualizerService.toggleFullScreen();
  }
  
  updateSensitivity(event: Event): void {
    const target = event.target as HTMLInputElement;
    const sensitivity = parseFloat(target.value);
    this.visualizerService.updateConfig({ sensitivity });
  }
  
  updateSmoothing(event: Event): void {
    const target = event.target as HTMLInputElement;
    const smoothing = parseFloat(target.value);
    this.visualizerService.updateConfig({ smoothing });
  }
}
