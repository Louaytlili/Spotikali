import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import type { Track } from '../../core/models/track';
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, CardComponent],
  template: `
  <div class="hero">
    <div>
      <h2>Welcome back, Neosynth</h2>
    </div>
    <img src="/assets/profile.png" alt="profile" style="height:48px;border-radius:999px" />
  </div>

    <section class="fade-in-up">
    <h3>Recently Played</h3>
    <div class="grid cards">
      <app-card *ngFor="let a of recentlyPlayed; let i = index" [class]="'stagger-' + ((i % 4) + 1)" [data]="a" [index]="i" [playlist]="recentlyPlayed"></app-card>
    </div>
  </section>

  <section class="fade-in-up">
    <h3>Made for You</h3>
    <div class="grid cards">
      <app-card *ngFor="let a of madeForYou; let i = index" [class]="'stagger-' + ((i % 4) + 1)" [data]="a" [index]="i" [playlist]="madeForYou"></app-card>
    </div>
  </section>

  <section class="fade-in-up">
    <h3>Popular Albums</h3>
    <div class="grid cards">
      <app-card *ngFor="let a of popular; let i = index" [class]="'stagger-' + ((i % 4) + 1)" [data]="a" [index]="i" [playlist]="popular"></app-card>
    </div>
  </section>
  `,
  styles: [
    `:host{display:block}`,
    `:host .hero{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;color:#fff}`,
    `:host .sticky-header{position:sticky;top:0;z-index:40;backdrop-filter:blur(6px);padding:12px 0;transition:all .18s}`,
    `:host .sticky-header.shrink{padding:8px 0;transform:scale(.99)}`,
    `:host .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-bottom:32px}`,
    `@media (max-width:1100px){ :host .grid{grid-template-columns:repeat(3,minmax(0,1fr))} }`,
    `@media (max-width:800px){ :host .grid{grid-template-columns:repeat(2,minmax(0,1fr))} }`,
    `:host h3{color:#fff;margin:8px 0 12px;font-size:18px;font-weight:700}`
  ]
})
export class HomeComponent {
  data = inject(DataService);
  recentlyPlayed: Track[] = Array.from({ length: 6 }).map((_, i) => ({ id: `rp-${i}`, coverUrl: `https://picsum.photos/320/320?random=${i}`, title: `Song ${i+1}`, artist: 'Artist', album: 'Single', src: i < 3 ? `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${i+1}.mp3` : '' }));
  madeForYou: Track[] = Array.from({ length: 6 }).map((_, i) => ({ id: `mf-${i}`, coverUrl: `https://picsum.photos/320/320?random=${i+10}`, title: `Mix ${i+1}`, artist: 'Curated', album: 'Mix', src: i < 2 ? `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${i+1}.mp3` : '' }));
  popular: Track[] = Array.from({ length: 6 }).map((_, i) => ({ id: `pop-${i}`, coverUrl: `https://picsum.photos/320/320?random=${i+20}`, title: `Album ${i+1}`, artist: 'Various', album: 'Compilation', src: '' }));
}
