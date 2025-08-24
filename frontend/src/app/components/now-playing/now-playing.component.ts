import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../core/services/player.service';

@Component({
  selector: 'app-now-playing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="now-playing-root">
      <div class="now-left">
        <img [src]="service.currentArt()" class="now-art" alt="art" />
        <div class="now-meta">
          <div class="now-title">{{ service.currentTitle() }}</div>
          <div class="now-artist">{{ service.currentArtist() }}</div>
          <div class="now-actions">
            <button (click)="service.togglePlay()">Play/Pause</button>
            <button (click)="service.toggleShuffle()">Shuffle</button>
          </div>
        </div>
      </div>
      <div class="now-right">
        <div class="progress">
          <div class="bar"><div class="fill" [style.width.%]="service.progress()"></div></div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .now-playing-root { display:flex; gap:12px; align-items:center; padding:12px; }
      .now-art { width:120px; height:120px; border-radius:8px; object-fit:cover; }
      .now-meta { display:flex; flex-direction:column; gap:8px; }
      .now-title { font-weight:800; font-size:1.2rem; }
      .fill { background:var(--accent); height:8px; border-radius:999px; }
      .bar { background:rgba(255,255,255,0.04); height:8px; border-radius:999px; overflow:hidden; }
    `,
  ],
})
export class NowPlayingComponent {
  readonly service = inject(PlayerService);

  // modular functions for reuse
  togglePlay() { this.service.togglePlay(); }
  toggleShuffle() { this.service.toggleShuffle(); }
}
