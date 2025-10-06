import { Component, Input, ViewChild, ElementRef, AfterViewInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../core/services/player.service';

@Component({
  selector: 'app-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <canvas #canvas class="viz-canvas" width="300" height="40" aria-hidden="true"></canvas>
  `,
  styles: [``]
})
export class VisualizerComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private raf = 0;
  private readonly player = inject(PlayerService);

  ngAfterViewInit(): void {
    // start when view exists; component user should call start/stop via methods
  }

  start() {
    this.stop();
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const draw = () => {
      try {
        const data = this.player.getAnalyserData();
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0,0,w,h);
        if (data && data.length) {
          const step = Math.ceil(data.length / 24);
          const barW = w / 24;
          for (let i = 0; i < 24; i++) {
            const idx = i * step;
            const v = (data[idx] || 0) / 255;
            const barH = Math.max(2, v * h);
            const x = i * barW;
            ctx.fillStyle = `rgba(29,185,84,${0.6 * v})`;
            ctx.fillRect(x, h - barH, barW * 0.8, barH);
          }
        }
      } catch (e) { /* ignore */ }
      this.raf = requestAnimationFrame(draw);
    };
    this.raf = requestAnimationFrame(draw);
  }

  stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }

  ngOnDestroy(): void { this.stop(); }
}
