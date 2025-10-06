import { Injectable, signal, computed, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PlayerService } from './player.service';

interface DynamicBackground {
  imageUrl: string;
  dominantColor: string;
  accentColor: string;
  blurDataUrl: string;
  gradient: string;
}

@Injectable({
  providedIn: 'root'
})
export class DynamicBackgroundService {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  
  // Signals for reactive background state
  private currentBackground = signal<DynamicBackground>({
    imageUrl: '',
    dominantColor: '#1a1a1a',
    accentColor: '#1db954',
    blurDataUrl: '',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)'
  });

  // Computed properties for easy access
  readonly background = computed(() => this.currentBackground());
  readonly dominantColor = computed(() => this.background().dominantColor);
  readonly accentColor = computed(() => this.background().accentColor);
  readonly gradient = computed(() => this.background().gradient);

  constructor(private playerService: PlayerService) {
    // Initialize canvas only in browser environment
    if (this.isBrowser) {
      this.canvas = document.createElement('canvas');
      this.ctx = this.canvas.getContext('2d');
    }
    
    // Watch for track changes and update background
    effect(() => {
      const track = this.playerService.getCurrentTrack();
      if (track?.coverUrl || track?.art) {
        this.updateBackground(track.coverUrl || track.art || '');
      }
    });
  }

  async updateBackground(imageUrl: string): Promise<void> {
    try {
      if (!imageUrl || !this.isBrowser) {
        this.setDefaultBackground();
        return;
      }

      const colors = await this.extractColors(imageUrl);
      
      const gradient = this.generateGradient(colors);

      this.currentBackground.set({
        imageUrl,
        dominantColor: colors.dominant,
        accentColor: colors.accent,
        blurDataUrl: '',
        gradient
      });

      // Apply CSS custom properties for smooth transitions
      this.applyCSSVariables(colors, gradient);

    } catch (error) {
      console.warn('Background update failed:', error);
      this.setDefaultBackground();
    }
  }

  private setDefaultBackground(): void {
    this.currentBackground.set({
      imageUrl: '',
      dominantColor: '#1a1a1a',
      accentColor: '#1db954',
      blurDataUrl: '',
      gradient: 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)'
    });

    if (this.isBrowser) {
      this.applyCSSVariables(
        { dominant: '#1a1a1a', accent: '#1db954' },
        'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)'
      );
    }
  }

  private async extractColors(imageUrl: string): Promise<{ dominant: string; accent: string; }> {
    if (!this.isBrowser || !this.canvas || !this.ctx) {
      return { dominant: '#1a1a1a', accent: '#1db954' };
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        try {
          if (!this.canvas || !this.ctx) {
            resolve({ dominant: '#1a1a1a', accent: '#1db954' });
            return;
          }
          
          this.canvas.width = 100;
          this.canvas.height = 100;
          this.ctx.drawImage(img, 0, 0, 100, 100);
          
          const imageData = this.ctx.getImageData(0, 0, 100, 100);
          const colors = this.analyzeColors(imageData);
          
          resolve(colors);
        } catch (error) {
          resolve({ dominant: '#1a1a1a', accent: '#1db954' });
        }
      };
      
      img.onerror = () => resolve({ dominant: '#1a1a1a', accent: '#1db954' });
      img.src = imageUrl;
    });
  }

  private analyzeColors(imageData: ImageData): { dominant: string; accent: string; } {
    const data = imageData.data;
    const colorCounts: { [key: string]: number } = {};
    
    // Sample every 4th pixel for performance
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const alpha = data[i + 3];
      
      if (alpha < 128) continue; // Skip transparent pixels
      
      // Group similar colors together
      const key = `${Math.floor(r / 32) * 32},${Math.floor(g / 32) * 32},${Math.floor(b / 32) * 32}`;
      colorCounts[key] = (colorCounts[key] || 0) + 1;
    }
    
    // Find the most common colors
    const sortedColors = Object.entries(colorCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
    
    if (sortedColors.length === 0) {
      return { dominant: '#1a1a1a', accent: '#1db954' };
    }
    
    // Get dominant color (most frequent)
    const [r, g, b] = sortedColors[0][0].split(',').map(Number);
    const dominant = this.rgbToHex(r, g, b);
    
    // Find accent color (complementary or high contrast)
    let accent = '#1db954'; // Default green
    for (const [colorKey] of sortedColors.slice(1)) {
      const [ar, ag, ab] = colorKey.split(',').map(Number);
      const brightness = (ar * 299 + ag * 587 + ab * 114) / 1000;
      const dominantBrightness = (r * 299 + g * 587 + b * 114) / 1000;
      
      if (Math.abs(brightness - dominantBrightness) > 100) {
        accent = this.rgbToHex(ar, ag, ab);
        break;
      }
    }
    
    return { dominant, accent };
  }

  private rgbToHex(r: number, g: number, b: number): string {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  private generateGradient(colors: { dominant: string; accent: string; }): string {
    const { dominant, accent } = colors;
    
    // Create dynamic gradient based on extracted colors
    return `linear-gradient(135deg, ${dominant} 0%, ${this.adjustBrightness(dominant, -20)} 50%, ${accent}20 100%)`;
  }

  private adjustBrightness(hex: string, percent: number): string {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + percent));
    const g = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + percent));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + percent));
    return "#" + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
  }

  private applyCSSVariables(colors: { dominant: string; accent: string; }, gradient: string): void {
    if (!this.isBrowser) return;

    const root = document.documentElement;
    root.style.setProperty('--dynamic-bg-dominant', colors.dominant);
    root.style.setProperty('--dynamic-bg-accent', colors.accent);
    root.style.setProperty('--dynamic-bg-gradient', gradient);
    
    // Additional theme variables
    root.style.setProperty('--dynamic-bg-text', this.getContrastColor(colors.dominant));
    root.style.setProperty('--dynamic-bg-text-secondary', this.getContrastColor(colors.dominant, 0.7));
  }

  private getContrastColor(hexColor: string, opacity: number = 1): string {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    const color = brightness > 128 ? '0,0,0' : '255,255,255';
    
    return `rgba(${color},${opacity})`;
  }
}
