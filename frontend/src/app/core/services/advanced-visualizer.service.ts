import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface VisualizerConfig {
  mode: 'bars' | 'circular' | 'waveform' | 'particles' | 'spiral' | 'galaxy';
  sensitivity: number;
  colors: string[];
  smoothing: number;
  particleCount?: number;
  barCount?: number;
}

export interface AudioAnalysisData {
  frequencyData: Uint8Array;
  timeData: Uint8Array;
  volume: number;
  bass: number;
  mid: number;
  treble: number;
  beats: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AdvancedVisualizerService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dataArray: Uint8Array<ArrayBuffer> | null = null;
  private timeDataArray: Uint8Array<ArrayBuffer> | null = null;
  private source: MediaElementAudioSourceNode | null = null;
  private animationId: number | null = null;
  
  // Canvas references for different visualizer modes
  private canvases: Map<string, HTMLCanvasElement> = new Map();
  private contexts: Map<string, CanvasRenderingContext2D> = new Map();
  
  // Signals for reactive state
  private isActive = signal(false);
  private currentMode = signal<VisualizerConfig['mode']>('bars');
  private fullScreen = signal(false);
  private audioData = signal<AudioAnalysisData>({
    frequencyData: new Uint8Array(0),
    timeData: new Uint8Array(0),
    volume: 0,
    bass: 0,
    mid: 0,
    treble: 0,
    beats: false
  });
  
  // Configuration
  private config = signal<VisualizerConfig>({
    mode: 'bars',
    sensitivity: 0.8,
    colors: ['#1db954', '#1ed760', '#1aa34a', '#17a2b8', '#6f42c1'],
    smoothing: 0.8,
    particleCount: 150,
    barCount: 64
  });
  
  // Computed properties
  readonly isVisualizerActive = computed(() => this.isActive());
  readonly visualizerMode = computed(() => this.currentMode());
  readonly isFullScreen = computed(() => this.fullScreen());
  readonly currentAudioData = computed(() => this.audioData());
  readonly visualizerConfig = computed(() => this.config());
  
  // Beat detection
  private beatHistory: number[] = [];
  private lastBeatTime = 0;
  private bassThreshold = 0;
  
  // Particle system for particle mode
  private particles: Particle[] = [];
  
  constructor() {
    if (this.isBrowser) {
      this.initializeAudioContext();
    }
  }
  
  private initializeAudioContext(): void {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.analyser = this.audioContext.createAnalyser();
      
      // Configure analyser
      this.analyser.fftSize = 512;
      this.analyser.smoothingTimeConstant = this.config().smoothing;
      
      // Initialize data arrays
      const bufferLength = this.analyser.frequencyBinCount;
      this.dataArray = new Uint8Array(bufferLength) as Uint8Array<ArrayBuffer>;
      this.timeDataArray = new Uint8Array(bufferLength) as Uint8Array<ArrayBuffer>;
      
    } catch (error) {
      console.warn('Failed to initialize audio context:', error);
    }
  }
  
  connectAudio(audioElement: HTMLAudioElement): void {
    if (!this.audioContext || !this.analyser || !this.isBrowser) return;
    
    try {
      // Avoid creating multiple sources
      if (this.source) {
        this.source.disconnect();
      }
      
      this.source = this.audioContext.createMediaElementSource(audioElement);
      this.source.connect(this.analyser);
      this.analyser.connect(this.audioContext.destination);
      
    } catch (error) {
      console.warn('Failed to connect audio source:', error);
    }
  }
  
  startVisualizer(canvasId: string): void {
    if (!this.isBrowser || !this.analyser || !this.dataArray) return;
    
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    this.canvases.set(canvasId, canvas);
    this.contexts.set(canvasId, ctx);
    
    this.isActive.set(true);
    this.initializeParticles(canvas);
    this.animate(canvasId);
  }
  
  stopVisualizer(): void {
    this.isActive.set(false);
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
  
  setMode(mode: VisualizerConfig['mode']): void {
    this.currentMode.set(mode);
    this.config.update(config => ({ ...config, mode }));
  }
  
  toggleFullScreen(): void {
    this.fullScreen.update(fs => !fs);
  }
  
  updateConfig(newConfig: Partial<VisualizerConfig>): void {
    this.config.update(config => ({ ...config, ...newConfig }));
    
    if (this.analyser && newConfig.smoothing !== undefined) {
      this.analyser.smoothingTimeConstant = newConfig.smoothing;
    }
  }
  
  private animate(canvasId: string): void {
    if (!this.isActive() || !this.analyser || !this.dataArray || !this.timeDataArray) return;
    
    // Get frequency and time domain data
    this.analyser.getByteFrequencyData(this.dataArray);
    this.analyser.getByteTimeDomainData(this.timeDataArray);
    
    // Analyze audio
    const analysis = this.analyzeAudio(this.dataArray, this.timeDataArray);
    this.audioData.set(analysis);
    
    // Render visualization
    const canvas = this.canvases.get(canvasId);
    const ctx = this.contexts.get(canvasId);
    
    if (canvas && ctx) {
      this.renderVisualization(ctx, canvas, analysis);
    }
    
    this.animationId = requestAnimationFrame(() => this.animate(canvasId));
  }
  
  private analyzeAudio(frequencyData: Uint8Array, timeData: Uint8Array): AudioAnalysisData {
    const config = this.config();
    
    // Calculate volume (RMS)
    let sum = 0;
    for (let i = 0; i < timeData.length; i++) {
      const sample = (timeData[i] - 128) / 128;
      sum += sample * sample;
    }
    const volume = Math.sqrt(sum / timeData.length) * config.sensitivity;
    
    // Frequency band analysis
    const bassEnd = Math.floor(frequencyData.length * 0.1);
    const midEnd = Math.floor(frequencyData.length * 0.3);
    
    let bass = 0, mid = 0, treble = 0;
    
    // Bass (0-10%)
    for (let i = 0; i < bassEnd; i++) {
      bass += frequencyData[i];
    }
    bass = (bass / bassEnd / 255) * config.sensitivity;
    
    // Mid (10-30%)
    for (let i = bassEnd; i < midEnd; i++) {
      mid += frequencyData[i];
    }
    mid = (mid / (midEnd - bassEnd) / 255) * config.sensitivity;
    
    // Treble (30-100%)
    for (let i = midEnd; i < frequencyData.length; i++) {
      treble += frequencyData[i];
    }
    treble = (treble / (frequencyData.length - midEnd) / 255) * config.sensitivity;
    
    // Beat detection
    const beats = this.detectBeat(bass);
    
    return {
      frequencyData,
      timeData,
      volume: Math.min(volume * 2, 1),
      bass: Math.min(bass * 1.5, 1),
      mid: Math.min(mid * 1.2, 1),
      treble: Math.min(treble, 1),
      beats
    };
  }
  
  private detectBeat(bass: number): boolean {
    const now = Date.now();
    
    // Update bass threshold (adaptive)
    this.beatHistory.push(bass);
    if (this.beatHistory.length > 20) {
      this.beatHistory.shift();
    }
    
    const avgBass = this.beatHistory.reduce((a, b) => a + b, 0) / this.beatHistory.length;
    this.bassThreshold = avgBass * 1.3;
    
    // Detect beat
    const isBeat = bass > this.bassThreshold && (now - this.lastBeatTime) > 300;
    
    if (isBeat) {
      this.lastBeatTime = now;
    }
    
    return isBeat;
  }
  
  private renderVisualization(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, data: AudioAnalysisData): void {
    const config = this.config();
    const mode = config.mode;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set canvas size to match display size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    
    // Render based on mode
    switch (mode) {
      case 'bars':
        this.renderBars(ctx, canvas, data, config);
        break;
      case 'circular':
        this.renderCircular(ctx, canvas, data, config);
        break;
      case 'waveform':
        this.renderWaveform(ctx, canvas, data, config);
        break;
      case 'particles':
        this.renderParticles(ctx, canvas, data, config);
        break;
      case 'spiral':
        this.renderSpiral(ctx, canvas, data, config);
        break;
      case 'galaxy':
        this.renderGalaxy(ctx, canvas, data, config);
        break;
    }
  }
  
  private renderBars(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, data: AudioAnalysisData, config: VisualizerConfig): void {
    const { frequencyData, beats } = data;
    const barCount = config.barCount || 64;
    const barWidth = (canvas.width / window.devicePixelRatio) / barCount;
    const colors = config.colors;
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, canvas.height / window.devicePixelRatio, 0, 0);
    colors.forEach((color, index) => {
      gradient.addColorStop(index / (colors.length - 1), color);
    });
    
    ctx.fillStyle = gradient;
    
    // Beat effect
    const beatScale = beats ? 1.2 : 1;
    
    for (let i = 0; i < barCount; i++) {
      const dataIndex = Math.floor((i / barCount) * frequencyData.length);
      const barHeight = (frequencyData[dataIndex] / 255) * (canvas.height / window.devicePixelRatio) * 0.8 * beatScale;
      
      const x = i * barWidth;
      const y = (canvas.height / window.devicePixelRatio) - barHeight;
      
      // Add glow effect
      ctx.shadowBlur = beats ? 20 : 10;
      ctx.shadowColor = colors[i % colors.length];
      
      ctx.fillRect(x, y, barWidth - 2, barHeight);
    }
    
    ctx.shadowBlur = 0;
  }
  
  private renderCircular(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, data: AudioAnalysisData, config: VisualizerConfig): void {
    const { frequencyData, beats } = data;
    const centerX = canvas.width / window.devicePixelRatio / 2;
    const centerY = canvas.height / window.devicePixelRatio / 2;
    const radius = Math.min(centerX, centerY) * 0.3;
    const maxRadius = Math.min(centerX, centerY) * 0.8;
    const colors = config.colors;
    
    const beatScale = beats ? 1.3 : 1;
    
    // Draw circular bars
    for (let i = 0; i < frequencyData.length; i++) {
      const angle = (i / frequencyData.length) * Math.PI * 2;
      const barHeight = (frequencyData[i] / 255) * (maxRadius - radius) * beatScale;
      
      const x1 = centerX + Math.cos(angle) * radius;
      const y1 = centerY + Math.sin(angle) * radius;
      const x2 = centerX + Math.cos(angle) * (radius + barHeight);
      const y2 = centerY + Math.sin(angle) * (radius + barHeight);
      
      ctx.strokeStyle = colors[i % colors.length];
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      
      if (beats) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = colors[i % colors.length];
      }
      
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    
    ctx.shadowBlur = 0;
  }
  
  private renderWaveform(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, data: AudioAnalysisData, config: VisualizerConfig): void {
    const { timeData, beats } = data;
    const width = canvas.width / window.devicePixelRatio;
    const height = canvas.height / window.devicePixelRatio;
    const colors = config.colors;
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    colors.forEach((color, index) => {
      gradient.addColorStop(index / (colors.length - 1), color);
    });
    
    ctx.strokeStyle = gradient;
    ctx.lineWidth = beats ? 4 : 2;
    ctx.lineCap = 'round';
    
    if (beats) {
      ctx.shadowBlur = 20;
      ctx.shadowColor = colors[0];
    }
    
    ctx.beginPath();
    
    const sliceWidth = width / timeData.length;
    let x = 0;
    
    for (let i = 0; i < timeData.length; i++) {
      const v = timeData[i] / 128.0;
      const y = (v * height) / 2;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      
      x += sliceWidth;
    }
    
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  
  private initializeParticles(canvas: HTMLCanvasElement): void {
    const config = this.config();
    this.particles = [];
    
    for (let i = 0; i < (config.particleCount || 150); i++) {
      this.particles.push(new Particle(canvas));
    }
  }
  
  private renderParticles(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, data: AudioAnalysisData, config: VisualizerConfig): void {
    const { volume, beats } = data;
    const colors = config.colors;
    
    // Update and draw particles
    this.particles.forEach((particle, index) => {
      particle.update(volume, beats, colors[index % colors.length]);
      particle.draw(ctx);
    });
  }
  
  private renderSpiral(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, data: AudioAnalysisData, config: VisualizerConfig): void {
    const { frequencyData, beats } = data;
    const centerX = canvas.width / window.devicePixelRatio / 2;
    const centerY = canvas.height / window.devicePixelRatio / 2;
    const colors = config.colors;
    
    const beatScale = beats ? 1.5 : 1;
    
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    
    for (let i = 0; i < frequencyData.length; i++) {
      const angle = (i / frequencyData.length) * Math.PI * 8; // Multiple spirals
      const radius = (frequencyData[i] / 255) * 100 * beatScale + i * 0.5;
      
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      ctx.strokeStyle = colors[i % colors.length];
      
      if (beats && i % 4 === 0) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = colors[i % colors.length];
      }
      
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    ctx.shadowBlur = 0;
  }
  
  private renderGalaxy(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, data: AudioAnalysisData, config: VisualizerConfig): void {
    const { frequencyData, volume, beats } = data;
    const centerX = canvas.width / window.devicePixelRatio / 2;
    const centerY = canvas.height / window.devicePixelRatio / 2;
    const colors = config.colors;
    
    const beatScale = beats ? 1.4 : 1;
    const galaxyRotation = Date.now() * 0.001 * volume;
    
    // Draw galaxy arms
    for (let arm = 0; arm < 3; arm++) {
      for (let i = 0; i < frequencyData.length / 3; i++) {
        const dataIndex = arm * Math.floor(frequencyData.length / 3) + i;
        const intensity = frequencyData[dataIndex] / 255;
        
        const baseAngle = (arm * Math.PI * 2) / 3;
        const spiralAngle = baseAngle + (i * 0.1) + galaxyRotation;
        const radius = i * 2 + intensity * 50 * beatScale;
        
        const x = centerX + Math.cos(spiralAngle) * radius;
        const y = centerY + Math.sin(spiralAngle) * radius;
        
        // Create star effect
        const starSize = intensity * 3 + 1;
        ctx.fillStyle = colors[arm % colors.length];
        ctx.globalAlpha = intensity * 0.8 + 0.2;
        
        if (beats && i % 8 === 0) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = colors[arm % colors.length];
        }
        
        ctx.beginPath();
        ctx.arc(x, y, starSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }
}

// Particle class for particle visualizer mode
class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  
  constructor(canvas: HTMLCanvasElement) {
    this.x = Math.random() * (canvas.width / window.devicePixelRatio);
    this.y = Math.random() * (canvas.height / window.devicePixelRatio);
    this.vx = (Math.random() - 0.5) * 2;
    this.vy = (Math.random() - 0.5) * 2;
    this.size = Math.random() * 3 + 1;
    this.color = '#1db954';
    this.life = 1;
    this.maxLife = Math.random() * 100 + 50;
  }
  
  update(volume: number, beats: boolean, color: string): void {
    this.color = color;
    
    // Move based on volume
    this.vx += (Math.random() - 0.5) * volume * 0.5;
    this.vy += (Math.random() - 0.5) * volume * 0.5;
    
    // Beat effect
    if (beats) {
      this.vx *= 1.5;
      this.vy *= 1.5;
      this.size = Math.min(this.size * 1.2, 8);
    } else {
      this.size *= 0.99;
    }
    
    this.x += this.vx;
    this.y += this.vy;
    
    // Friction
    this.vx *= 0.98;
    this.vy *= 0.98;
    
    // Life cycle
    this.life -= 1;
    if (this.life <= 0) {
      this.life = this.maxLife;
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * window.innerHeight;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D): void {
    const alpha = this.life / this.maxLife;
    ctx.globalAlpha = alpha * 0.8;
    ctx.fillStyle = this.color;
    
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.globalAlpha = 1;
  }
}
