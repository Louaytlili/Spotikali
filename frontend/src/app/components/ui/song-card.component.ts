import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { PlayerService } from '../../core/services/player.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-song-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="song-card card" role="button" tabindex="0" (click)="onActivate()" (keydown.enter)="onActivate()" (keydown.space)="onActivate()" (mouseenter)="onHoverStart()" (mouseleave)="onHoverStop()" [attr.aria-label]="title">
      <div class="art-wrap tilt-wrap">
  <img class="song-art tilt lazy-img" [src]="art" [alt]="title" loading="lazy" decoding="async" />
  <button class="play-overlay" aria-label="Play" title="Play" (click)="$event.stopPropagation(); onActivate()">▶</button>
      </div>
      <div class="song-meta">
        <div class="song-title">{{ title }}</div>
        <div class="song-sub">{{ sub }}</div>
      </div>
    </div>
  `,
  styles: [
   `.song-card { display:flex; flex-direction:column; gap:8px; align-items:center; padding:12px; border-radius:12px; transition: transform 160ms ease, box-shadow 160ms ease; position:relative; width:220px; }
    .song-card:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(0,0,0,0.6); }
  .song-art { width:160px; height:160px; border-radius:12px; object-fit:cover; display:block; }
  .art-wrap { position:relative; width:160px; height:160px; }
    .play-overlay { position:absolute; inset:auto; right:10px; bottom:10px; background: linear-gradient(90deg, var(--neon-1), #00FFB2); color:#000; border:none; border-radius:12px; padding:8px 10px; opacity:0; transform: translateY(6px); transition: opacity 160ms ease, transform 160ms ease; cursor:pointer; }
    .song-card:hover .play-overlay, .song-card:focus .play-overlay { opacity:1; transform: translateY(0); }
    .song-title { font-weight:800; color:var(--text); margin-top:8px; }
    .song-sub { color:var(--muted); font-size:0.9rem; }
   `,
  ],
})
export class SongCardComponent {
  @Input() title = '';
  @Input() sub = '';
  @Input() art = '';
  // optional track payload compatible with PlayerService.Track
  @Input() track: any | null = null;
  @Output() activate = new EventEmitter<void>();
  private readonly player = inject(PlayerService);

  onActivate() {
    this.activate.emit();
  }

  onHoverStart() { try { if (this.track) this.player.previewTrack?.(this.track); else this.player.previewTrack?.(null); } catch { } }
  onHoverStop() { try { this.player.previewTrack?.(null); } catch { } }
}
