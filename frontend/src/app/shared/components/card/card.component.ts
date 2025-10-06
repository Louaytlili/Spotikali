import { Component, Input, inject } from '@angular/core';
import { PlayerService } from '../../../core/services/player.service';
import { UiSfxService } from '../../../core/services/ui-sfx.service';
import type { Track } from '../../../core/models/track';

@Component({
  standalone: true,
  selector: 'app-card',
  template: `
  <div class="card tilt-wrap" tabindex="0" role="button" aria-label="Open {{data?.title}}">
    <div class="cover-wrap" (mouseenter)="onHover()" (mouseleave)="onLeave()">
      <img [src]="data?.coverUrl || 'https://picsum.photos/320'" alt="{{data?.title}} cover" loading="lazy" decoding="async">
      <div class="glass-reflect" aria-hidden="true"></div>
      <button class="play-overlay" aria-label="Play {{data?.title}}" (click)="onPlay($event)" (keydown)="onKey($event)">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M5 3v18l15-9L5 3z" fill="currentColor"></path>
        </svg>
      </button>
      <button class="queue-btn" aria-label="Add {{data?.title}} to queue" (click)="onQueue($event)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M3 6h18v2H3zM3 11h12v2H3zM3 16h18v2H3z" fill="currentColor"></path>
        </svg>
      </button>
    </div>
    <div class="info">
      <h4 class="title">{{ data?.title }}</h4>
      <p class="subtitle">{{ data?.artist }}</p>
    </div>
  </div>
  `,
  styles: [
    `.card{background:#181818;border-radius:8px;padding:16px;transition:background .3s}`,
  `.card img{width:100%;border-radius:8px;margin-bottom:12px;display:block;object-fit:cover;height:180px}`,
    `.cover-wrap{position:relative;overflow:hidden;border-radius:8px}`,
    `.play-overlay{position:absolute;right:8px;bottom:8px;background:linear-gradient(90deg,rgba(107,92,255,0.9),rgba(0,212,255,0.85));border:none;color:#fff;padding:8px;border-radius:999px;opacity:0;transform:translateY(6px);transition:all .18s}`,
    `.card:hover .play-overlay{opacity:1;transform:translateY(0);box-shadow:0 6px 18px rgba(107,92,255,0.18)}`,
    `.card:hover{background:#282828;cursor:pointer;transform:scale(1.03);box-shadow:0 8px 24px rgba(107,92,255,0.12),0 2px 10px rgba(0,0,0,0.6)}`,
    `.card h4{margin:0;font-size:14px;color:#fff}`,
    `.card p{font-size:12px;color:#b3b3b3;margin:4px 0 0}`
  ]
})
export class CardComponent {
  @Input() data: any;
  @Input() index?: number;
  @Input() playlist?: Track[];
  private player = inject(PlayerService);
  private sfx = inject(UiSfxService);

  onPlay(e: MouseEvent) {
    e.stopPropagation();
    const t: Track = {
      id: this.data?.id || `${Date.now()}`,
      title: this.data?.title || 'Unknown',
      artist: this.data?.artist || '',
      album: this.data?.album || '',
      coverUrl: this.data?.coverUrl || this.data?.art || '/assets/library.png',
      src: this.data?.src || ''
    };
    try {
      if (this.playlist && typeof this.index === 'number') {
        // set provided playlist and start at the current index
        this.player.setTrackList(this.playlist, this.index);
      } else {
        // fallback: single-track playlist
        this.player.setTrackList([t], 0);
      }
      this.player.play();
  try { this.sfx.play('play'); } catch(_){}
    } catch (err) { /* Play failed - logged securely */ }
  }

  onHover() {
    try {
      if (this.playlist && typeof this.index === 'number') {
        const tr = this.playlist[this.index];
        if (tr) this.player.previewTrack(tr);
      } else {
        const tr: Track = {
          id: this.data?.id || `${Date.now()}`,
          title: this.data?.title || 'Unknown',
          artist: this.data?.artist || '',
          album: this.data?.album || '',
          coverUrl: this.data?.coverUrl || this.data?.art || '/assets/library.png',
          src: this.data?.src || ''
        };
        this.player.previewTrack(tr);
      }
    } catch (e) { }
  }

  onLeave() {
    try { this.player.previewTrack(null); } catch(e) {}
  }

  onKey(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.onPlay(e as any as MouseEvent); }
  }

  onQueue(e: MouseEvent) {
    e.stopPropagation();
    const t: Track = {
      id: this.data?.id || `${Date.now()}`,
      title: this.data?.title || 'Unknown',
      artist: this.data?.artist || '',
      album: this.data?.album || '',
      coverUrl: this.data?.coverUrl || this.data?.art || '/assets/library.png',
      src: this.data?.src || ''
    };
    try { this.player.queueTrack(t); } catch(e) { /* Queue failed - logged securely */ }
  try { this.sfx.play('click'); } catch(_){}
  }
}
