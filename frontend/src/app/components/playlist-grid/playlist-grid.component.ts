import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-playlist-grid',
  standalone: true,
  template: `
    <section class="playlist-grid">
      <h2 class="section-title">Your Playlists</h2>
      <div class="cards">
        <div class="card" *ngFor="let p of playlists">
          <div class="cover"></div>
          <div class="meta">
            <div class="title">{{p.name}}</div>
            <div class="desc">{{p.desc}}</div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [``],
  imports: [CommonModule]
})
export class PlaylistGridComponent {
  playlists = [
    { name: 'AI Beats', desc: 'Various artists · 48 tracks' },
    { name: 'Glitch-Hop Essentials', desc: 'Curated · 32 tracks' },
    { name: 'Synthwave 2100', desc: 'Synthwave · 40 tracks' },
    { name: 'Lo-Fi Robots', desc: 'Chill · 24 tracks' },
    { name: 'Dream Pop', desc: 'Indie · 28 tracks' },
    { name: 'Midnight Drive', desc: 'Electronic · 36 tracks' },
  ];
}

