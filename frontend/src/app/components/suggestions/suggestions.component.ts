import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SongCardComponent } from '../ui/song-card.component';

interface Song { title: string; artist: string; duration: string; art: string }

@Component({
  selector: 'app-suggestions',
  standalone: true,
  template: `
    <aside class="suggestions panel">
      <h3>Suggested For You</h3>
      <div class="suggest-cards">
        <app-song-card *ngFor="let s of suggestions" [title]="s.title" [sub]="s.artist + ' · ' + s.duration" [art]="s.art"></app-song-card>
      </div>
    </aside>
  `,
  styles: [`
    .suggestions { width: 320px; }
    .suggest-cards { display:flex; flex-direction:column; gap:10px; }
    .song-card { display:flex; gap:8px; align-items:center; padding:8px; border-radius:8px; background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border:1px solid rgba(255,255,255,0.03); }
    .song-art { width:56px; height:56px; border-radius:6px; object-fit:cover; }
    .song-title { font-weight:700; color:var(--text); }
    .song-sub { color:var(--muted); font-size:0.9rem; }
  `],
  imports: [CommonModule, SongCardComponent]
})
export class SuggestionsComponent {
  suggestions: any[] = [
  { title: 'Neon Dreams', artist: 'CyberWave', duration: '3:42', art: '/assets/library.png' },
  { title: 'Midnight Drive', artist: 'Cityline', duration: '4:12', art: '/assets/library.png' },
  { title: 'Soft Glitch', artist: 'AI Beats', duration: '2:58', art: '/assets/library.png' },
  { title: 'Aurora', artist: 'Nightfall', duration: '3:20', art: '/assets/library.png' },
  { title: 'Glass Heart', artist: 'SynthRose', duration: '3:05', art: '/assets/profile.png' },
  { title: 'Pulse', artist: 'Electra', duration: '2:48', art: '/assets/library.png' },
  { title: 'Afterglow', artist: 'Neon Motel', duration: '3:22', art: '/assets/library.png' },
  ];
  // helper getters to avoid template strict-type errors (return `any`)
  getProp(i: number, key: string): any {
    const s = this.suggestions && this.suggestions[i];
    return s && s[key] ? s[key] : '';
  }
  getSub(i: number): string {
    const s = this.suggestions && this.suggestions[i];
    if (!s) return '';
    return `${s.artist || ''} · ${s.duration || ''}`;
  }
}
