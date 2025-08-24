import { Component, inject, ViewChild, ElementRef, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../core/services/player.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { ToastService } from '../../core/services/toast.service';
import { QueueComponent } from '../queue/queue.component';

@Component({
  selector: 'app-player',
  standalone: true,
  imports: [CommonModule, QueueComponent],
  template: `
    <div class="player-root" role="region" aria-label="Audio player" [class.playing]="service.isPlaying()">
      <div class="player-card">
        <div class="player-left">
          <div class="art-wrap">
            <img class="player-art" [src]="service.currentArt()" alt="album art" />
            <div class="art-gradient"></div>
          </div>
          <div class="player-meta">
            <div class="player-title">{{ service.currentTitle() }}</div>
            <div class="player-artist">{{ service.currentArtist() }}</div>
            <div class="meta-actions">
              <button class="icon-btn heart" [class.active]="isFavorited()" (click)="toggleFavorite()" aria-label="Toggle favorite">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path *ngIf="isFavorited()" d="M12 21s-7-4.35-9-7.02C1.2 11.4 2 7.5 5 5c1.5-1 3.5-1 5-0.1C12.5 3 14.5 4 16 5c3 2.5 3.8 6.4 2 8.98C19 16.65 12 21 12 21z"/>
                  <path *ngIf="!isFavorited()" d="M16.5 3c-1.7 0-3.4 1-4.5 2.2C10.9 4 9.2 3 7.5 3 4 3 1.5 5.8 1.5 9.2 1.5 13 5 15.9 11.1 20.5l0.9 0.6 0.9-0.6C19 15.9 22.5 13 22.5 9.2 22.5 5.8 20 3 16.5 3z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="player-controls">
          <div class="left-controls">
            <button class="icon-btn" [class.active]="service.shuffle()" (click)="service.toggleShuffle()" title="Shuffle" aria-label="Shuffle">🔀</button>
            <button class="control-btn small" aria-label="Previous" (click)="service.prev()" title="Previous">
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M6 4v7l10-7v7l2-1.4V4z"/></svg>
            </button>
            <button class="control-btn play" aria-label="Play/Pause" (click)="service.togglePlay()">
              <svg *ngIf="!service.isPlaying()" width="20" height="20" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              <svg *ngIf="service.isPlaying()" width="20" height="20" viewBox="0 0 24 24"><path d="M6 19h4V5H6zm8-14v14h4V5z"/></svg>
            </button>
            <button class="control-btn small" aria-label="Next" (click)="service.next()" title="Next">
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M16 4v7l-10-7v7l-2-1.4V4z"/></svg>
            </button>
            <button class="icon-btn" (click)="service.toggleRepeat()" [class.active]="service.repeatMode() !== 'off'" title="Repeat" aria-label="Repeat">🔁</button>
          </div>

          <div class="center-seek">
            <div class="time-left">{{ service.currentTimeFormatted() }}</div>
            <div class="seek-track" #seekTrack (click)="onSeek($event)" role="presentation">
              <div class="seek-fill" [style.width.%]="service.progress()"></div>
              <div class="seek-thumb" (mousedown)="startDrag($event)" (touchstart)="startDrag($event)" [style.left.%]="service.progress()" tabindex="0"></div>
            </div>
            <div class="time-right">{{ service.durationFormatted() }}</div>
          </div>

          <div class="right-controls">
            <button class="icon-btn" title="Queue" aria-label="Queue" (click)="toggleQueue()">☰</button>
            <div class="visualizer" aria-hidden="true">
              <span class="bar" *ngFor="let i of [0,1,2,3,4]"></span>
            </div>
          </div>
        </div>

        <div class="player-right">
          <input class="volume-range" type="range" min="0" max="100" [value]="service.volume()" (input)="onVolume($event)" aria-label="Volume control" />
        </div>
      </div>

      <!-- queue overlay (lightweight) -->
      <app-queue *ngIf="queueOpen" class="player-queue-overlay"></app-queue>
    </div>
  `,
  styles: [
    `
      :host { display:block; width:100%; }
      .player-root { display:flex; justify-content:center; padding:10px 12px; }

      .player-card { display:flex; align-items:center; gap:18px; width:100%; max-width:1150px; background: linear-gradient(180deg, rgba(20,20,20,0.75), rgba(10,10,10,0.6)); border-radius:14px; padding:14px; box-shadow: 0 12px 40px rgba(0,0,0,0.6); border: 1px solid rgba(255,255,255,0.03); }

      .player-left { display:flex; gap:14px; align-items:center; min-width:260px; }
      .art-wrap { position:relative; width:74px; height:74px; border-radius:12px; overflow:hidden; }
      .player-art { width:100%; height:100%; object-fit:cover; display:block; }
      .art-gradient { position:absolute; inset:0; background: linear-gradient(135deg, rgba(0,0,0,0.25), rgba(0,0,0,0.05)); pointer-events:none; }

      .player-meta { display:flex; flex-direction:column; gap:2px; min-width:0; }
      .player-title { font-weight:800; font-size:1.02rem; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .player-artist { color:#bdbdbd; font-size:0.86rem; overflow:hidden; text-overflow:ellipsis; }

      .meta-actions { margin-top:8px; }
      .icon-btn { background:transparent; border:none; color:#ddd; padding:6px; border-radius:8px; cursor:pointer; transition: transform 160ms ease, color 160ms ease; }
      .icon-btn.heart.active { color: var(--accent); transform: scale(1.06); }

      .player-controls { display:flex; gap:12px; align-items:center; flex:1; justify-content:center; padding:0 10px; }
      .left-controls, .right-controls { display:flex; gap:8px; align-items:center; }

      .control-btn { display:inline-flex; align-items:center; justify-content:center; min-width:44px; height:44px; border-radius:10px; background:transparent; border:none; color:#fff; cursor:pointer; transition: transform 160ms cubic-bezier(.2,.9,.2,1), box-shadow 200ms ease; }
      .control-btn.small svg { fill:#fff; opacity:0.9; }
      .control-btn.play { min-width:64px; height:64px; border-radius:999px; background:#1db954; color:#000; box-shadow: 0 12px 30px rgba(29,185,84,0.18); }

      .control-btn:hover { transform: translateY(-3px); }

      .center-seek { display:flex; align-items:center; gap:8px; min-width:360px; }
      .time-left, .time-right { color:#a8a8a8; font-size:0.8rem; width:48px; text-align:center; }
      .seek-track { position:relative; height:10px; flex:1; background: rgba(255,255,255,0.06); border-radius:999px; cursor:pointer; overflow:visible; }
      .seek-fill { position:absolute; left:0; top:0; bottom:0; background: linear-gradient(90deg, #1db954, rgba(29,185,84,0.85)); border-radius:999px; width:0%; transition: width 140ms linear; }
      .seek-thumb { position:absolute; top:50%; transform: translate(-50%,-50%); width:14px; height:14px; background: #fff; border-radius:50%; box-shadow: 0 6px 18px rgba(0,0,0,0.45); transition: left 140ms linear; touch-action:none; }

      .visualizer { display:flex; gap:4px; align-items:center; margin-left:6px; }
      .visualizer .bar { display:block; width:4px; height:8px; background: rgba(255,255,255,0.18); border-radius:2px; transform-origin:bottom; transition:height 160ms linear; }
      .player-root.playing .visualizer .bar { animation: vis 800ms infinite ease-in-out; }
      .player-root.playing .visualizer .bar:nth-child(2) { animation-delay: 120ms; }
      .player-root.playing .visualizer .bar:nth-child(3) { animation-delay: 240ms; }
      .player-root.playing .visualizer .bar:nth-child(4) { animation-delay: 360ms; }
      .player-root.playing .visualizer .bar:nth-child(5) { animation-delay: 480ms; }
      @keyframes vis { 0% { height:6px } 50% { height:20px } 100% { height:6px } }

      .player-right { margin-left:auto; min-width:180px; display:flex; align-items:center; justify-content:flex-end; gap:12px; }
      .volume-range { width:140px; accent-color: #1db954; }

      .player-queue-overlay { position:fixed; right:20px; bottom:120px; z-index:1200; }

      @media (max-width: 980px) {
        .player-card { gap:12px; }
        .center-seek { min-width:200px; }
      }

      @media (max-width: 520px) {
        .player-card { flex-direction:column; align-items:stretch; gap:10px; padding:10px; }
        .player-left { width:100%; }
        .player-controls { justify-content:space-between; }
        .player-right { width:100%; justify-content:flex-end; }
      }
    `,
  ],
})
export class PlayerComponent implements OnDestroy {
  readonly service = inject(PlayerService);
  readonly fav = inject(FavoritesService);
  readonly toast = inject(ToastService);

  @ViewChild('seekTrack', { static: true }) seekTrack!: ElementRef<HTMLElement>;

  private dragging = false;
  private _moveHandler = (e: Event) => this.onMove(e as any);
  private _upHandler = () => this.stopDrag();
  private _listeners: Array<{ type: string; fn: EventListenerOrEventListenerObject }> = [];

  queueOpen = false;

  // small helper for template to expose repeat mode
  repeatMode() { return this.service.repeatMode(); }

  isFavorited(): boolean {
    try {
      const t = this.service.getCurrentTrack();
      if (!t) return false;
      return !!this.fav.getAll().find((f) => f.title === t.title && f.artist === t.artist);
    } catch {
      return false;
    }
  }

  toggleFavorite() {
    try {
      const t = this.service.getCurrentTrack();
      if (!t) { this.toast.show('No track loaded', 'error', 2000); return; }
      if (this.isFavorited()) {
        this.fav.remove(t);
        this.toast.show(`Removed “${t.title}” from favorites`, 'info', 1500);
      } else {
        this.fav.add(t);
        this.toast.show(`Added “${t.title}” to favorites`, 'success', 1500);
      }
    } catch (err) {
      this.toast.show('Could not update favorites', 'error', 2000);
    }
  }

  onVolume(e: Event) { this.service.setVolume((e.target as HTMLInputElement).valueAsNumber); }

  onSeek(e: MouseEvent) {
    const el = (e.currentTarget as HTMLElement);
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    this.service.seekToPercent(pct);
  }

  startDrag(e: MouseEvent | TouchEvent) {
    e.preventDefault();
    this.dragging = true;
    // attach document listeners
    document.addEventListener('mousemove', this._moveHandler);
    document.addEventListener('mouseup', this._upHandler);
    document.addEventListener('touchmove', this._moveHandler, { passive: false } as any);
    document.addEventListener('touchend', this._upHandler);
    this._listeners.push({ type: 'mousemove', fn: this._moveHandler });
    this._listeners.push({ type: 'mouseup', fn: this._upHandler });
    this._listeners.push({ type: 'touchmove', fn: this._moveHandler });
    this._listeners.push({ type: 'touchend', fn: this._upHandler });

    // perform an immediate move to position thumb under initial pointer
    this.onMove(e as any);
  }

  onMove(e: MouseEvent | TouchEvent) {
    if (!this.dragging) return;
    let clientX: number;
    if ((e as TouchEvent).touches && (e as TouchEvent).touches.length) {
      clientX = (e as TouchEvent).touches[0].clientX;
    } else if ((e as TouchEvent).changedTouches && (e as TouchEvent).changedTouches.length) {
      clientX = (e as TouchEvent).changedTouches[0].clientX;
    } else {
      clientX = (e as MouseEvent).clientX;
    }
    const rect = this.seekTrack.nativeElement.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    // prevent default during touch move to avoid scrolling
    if (e.cancelable) (e as Event).preventDefault();
    this.service.seekToPercent(pct);
  }

  stopDrag() {
    if (!this.dragging) return;
    this.dragging = false;
    // remove listeners
    for (const l of this._listeners) {
      document.removeEventListener(l.type, l.fn as EventListenerOrEventListenerObject);
    }
    this._listeners = [];
  }

  toggleQueue() { this.queueOpen = !this.queueOpen; }

  @HostListener('window:keydown', ['$event'])
  handleKey(e: KeyboardEvent) {
    // ignore when typing in inputs
    const tgt = e.target as HTMLElement | null;
    if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || (tgt as HTMLElement).isContentEditable)) return;

    if (e.code === 'Space') {
      e.preventDefault();
      this.service.togglePlay();
      return;
    }
    // seek +/- 5s
    if (e.code === 'ArrowRight') {
      e.preventDefault();
      const dur = (this.service as any).duration ? (this.service as any).duration() : 0;
      if (dur > 0) {
        const delta = (5 / dur) * 100;
        this.service.seekToPercent(Math.min(100, this.service.progress() + delta));
      }
      return;
    }
    if (e.code === 'ArrowLeft') {
      e.preventDefault();
      const dur = (this.service as any).duration ? (this.service as any).duration() : 0;
      if (dur > 0) {
        const delta = (5 / dur) * 100;
        this.service.seekToPercent(Math.max(0, this.service.progress() - delta));
      }
      return;
    }
    // volume up/down
    if (e.code === 'ArrowUp') {
      e.preventDefault();
      const v = Math.min(100, this.service.volume() + 5);
      this.service.setVolume(v);
      return;
    }
    if (e.code === 'ArrowDown') {
      e.preventDefault();
      const v = Math.max(0, this.service.volume() - 5);
      this.service.setVolume(v);
      return;
    }
  }

  ngOnDestroy(): void {
    this.stopDrag();
  }
}
