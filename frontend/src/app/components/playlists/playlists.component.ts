import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService, Track } from '../../core/services/player.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-playlists',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="playlists-root">
      <h3>Playlists & Featured</h3>
      <div class="grid">
        <div class="card" *ngFor="let p of playlists" (click)="playPlaylist(p)">
          <div class="card-title">{{ p.title }}</div>
          <div class="card-sub">{{ p.subtitle }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .grid { display:grid; grid-template-columns: repeat(3,1fr); gap:12px; }
      .card { background:var(--card); padding:12px; border-radius:8px; cursor:pointer; }
    `,
  ],
})
export class PlaylistsComponent {
  readonly service = inject(PlayerService);
  readonly toast = inject(ToastService);

  playlists = [
    { title: 'Daily Mix', subtitle: 'Your personalized mix' },
    { title: 'Top Hits', subtitle: 'Popular right now' },
    { title: 'Chill Vibes', subtitle: 'Relax and unwind' },
  ];

  playPlaylist(p: { title: string; subtitle: string }) {
    // map a few sample tracks for the picked playlist and start playback
    const make = (t: string, a: string) => ({ title: t, artist: a, art: '/profile.png', src: '' } as Track);
    let tracks: Track[] = [];
    if (p.title === 'Daily Mix') {
      tracks = [make('Daily Song 1', 'Various'), make('Daily Song 2', 'Various'), make('Daily Song 3', 'Various')];
    } else if (p.title === 'Top Hits') {
      tracks = [make('Top Hit 1', 'Popular Artist'), make('Top Hit 2', 'Popular Artist'), make('Top Hit 3', 'Popular Artist')];
    } else if (p.title === 'Chill Vibes') {
      tracks = [make('Chill 1', 'Lo-fi'), make('Chill 2', 'Lo-fi'), make('Chill 3', 'Lo-fi')];
    } else {
      tracks = [make(p.title + ' - Track 1', p.subtitle || 'Artist')];
    }

    this.service.setTrackList(tracks);
    // ensure playback starts (service.play toggles play state)
    try { this.service.play(); } catch { /* ignore */ }
    this.toast.show(`Playing ${p.title}`, 'info', 3000);
  }
}
