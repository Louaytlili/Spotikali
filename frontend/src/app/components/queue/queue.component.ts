import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../core';
import type { Track } from '../../core/models/track';

@Component({
  selector: 'app-queue',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="queue-root">
      <h4>Up next</h4>
      <ul>
        <li *ngFor="let t of tracks; let i = index" draggable="true" (dragstart)="onDragStart($event, i)" (dragover)="$event.preventDefault()" (drop)="onDrop($event, i)">
          <img [src]="imgSrc(t)" alt="art" />
          <div class="meta">{{ t.title }} <div class="artist">{{ t.artist }}</div></div>
          <button (click)="playIndex(i)">Play</button>
        </li>
      </ul>
    </div>
  `,
  styles: [
    `
  .queue-root { padding:8px; max-width:360px; }
  :host { position:fixed; right:18px; bottom:92px; top:92px; z-index:10000; display:block; transform: translateX(8px); transition: transform 260ms cubic-bezier(.2,.9,.2,1), opacity 220ms ease; }
  :host(.open) { transform: translateX(0); }
      ul { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; }
      li { display:flex; align-items:center; gap:8px; padding:8px; border-radius:8px; background:var(--card); }
      li img { width:48px; height:48px; border-radius:6px; }
      .meta .artist { color:var(--muted); font-size:0.9rem; }
    `,
  ],
})
export class QueueComponent {
  readonly svc = inject(PlayerService);
  tracks: Track[] = [];

  ngOnInit() { this.tracks = this.svc.getPlaylist(); }

  playIndex(i: number) { this.svc.playFromList(this.tracks, i); }

  onDragStart(e: DragEvent, idx: number) { e.dataTransfer?.setData('text/plain', String(idx)); }
  onDrop(e: DragEvent, idx: number) {
    const raw = e.dataTransfer?.getData('text/plain');
    if (!raw) return;
    const fromIdx = Number(raw);
    this.svc.reorderTracks(fromIdx, idx);
    this.tracks = this.svc.getPlaylist();
  }

  imgSrc(t: any) { return t?.coverUrl ?? (t as any)?.art ?? '/assets/library.png'; }
}
