import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SongCardComponent } from '../ui/song-card.component';
import { SkeletonLoaderComponent } from '../ui/skeleton-loader.component';

@Component({
  selector: 'app-playlist-grid',
  standalone: true,
  template: `
    <section class="playlist-grid">
      <h2 class="section-title">Your Playlists</h2>
      <div class="cards-wrapper">
        <div class="cards">
          <ng-container *ngIf="!loading; else loadingTpl">
            <app-song-card *ngFor="let p of playlists" [title]="p.name" [sub]="p.desc + ' · ' + p.tracks + ' tracks'" [art]="p.art" [track]="{ id: p.name, title: p.name, artist: p.owner, coverUrl: p.art }"></app-song-card>
          </ng-container>
          <ng-template #loadingTpl>
            <app-skeleton-loader *ngFor="let i of [1,2,3,4]" size="card" class="card"></app-skeleton-loader>
          </ng-template>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .playlist-grid { padding: 8px 0; }
    .section-title { font-weight:800; margin-bottom:12px; color:var(--text); }
  .cards { display:grid; grid-template-columns: repeat(1, minmax(0,1fr)); gap:12px; }
    .card { display:flex; gap:10px; align-items:center; padding:10px; border-radius:10px; background:var(--card); border:1px solid rgba(255,255,255,0.02); }
    .cover-wrap {}
    .cover { width:72px; height:72px; border-radius:10px; overflow:hidden; }
    .cover-inner { width:100%; height:100%; background-size:cover; background-position:center; border-radius:8px; }
    .meta .title { font-weight:700; }
    .meta .desc { color:var(--muted); font-size:0.9rem; }

    /* Responsive 1 → 2 → 4 column flow (mobile → tablet → desktop) */
    @media (min-width: 640px) { .cards { grid-template-columns: repeat(2, minmax(0,1fr)); } }
    @media (min-width: 1024px) { .cards { grid-template-columns: repeat(4, minmax(0,1fr)); } }
  /* Staggered entrance */
  .cards > * { opacity:0; transform: translateY(8px); animation: cardIn 420ms cubic-bezier(.2,.9,.2,1) forwards; }
  .cards > *:nth-child(1) { animation-delay: 40ms } 
  .cards > *:nth-child(2) { animation-delay: 80ms } 
  .cards > *:nth-child(3) { animation-delay: 120ms } 
  .cards > *:nth-child(4) { animation-delay: 160ms } 
  .cards > *:nth-child(5) { animation-delay: 200ms } 
  .cards > *:nth-child(6) { animation-delay: 240ms } 
  @keyframes cardIn { to { opacity:1; transform: translateY(0); } }
  `],
  imports: [CommonModule, SongCardComponent, SkeletonLoaderComponent]
})
export class PlaylistGridComponent {
  loading = true;
  playlists = [
  { name: 'AI Beats', desc: 'Various artists', tracks: 48, owner: 'NeoSynth', art: '/assets/library.png' },
  { name: 'Glitch-Hop Essentials', desc: 'Curated selections', tracks: 32, owner: 'Curator', art: '/assets/library.png' },
  { name: 'Synthwave 2100', desc: 'Future synth classics', tracks: 40, owner: 'CyberWave', art: '/assets/library.png' },
  { name: 'Lo-Fi Robots', desc: 'Chill robot beats', tracks: 24, owner: 'LoFi Lab', art: '/assets/library.png' },
  { name: 'Dream Pop', desc: 'Indie dreamscapes', tracks: 28, owner: 'Nightfall', art: '/assets/library.png' },
  { name: 'Midnight Drive', desc: 'Late night electronic', tracks: 36, owner: 'Cityline', art: '/assets/library.png' },
  ];

  constructor() { setTimeout(() => this.loading = false, 700); }
}

