import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-particle-visualizer',
  imports: [CommonModule],
  template: `<canvas #c style="width:100%;height:80px;display:block"></canvas>`,
})
export class ParticleVisualizerComponent implements AfterViewInit, OnDestroy {
  @ViewChild('c', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  private raf = 0;

  ngAfterViewInit(): void {
    const ctx = this.canvas.nativeElement.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = 'rgba(255,255,255,0.02)';
    ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
  }
  ngOnDestroy(): void { if (this.raf) cancelAnimationFrame(this.raf); }
}
