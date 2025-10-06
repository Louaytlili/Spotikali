import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaylistGridComponent } from '../playlist-grid/playlist-grid.component';

@Component({
  selector: 'app-main-content',
  standalone: true,
  imports: [CommonModule, PlaylistGridComponent],
  template: `
    <main class="main-content">
      <section class="home-hero panel">
        <h2 class="hero-title neon-text">Welcome back — NeoSynth</h2>
        <p class="hero-sub muted">Your personalized mixes and recent plays</p>
      </section>

      <app-playlist-grid></app-playlist-grid>
    </main>
  `,
  styles: [``]
})
export class MainContentComponent {}
