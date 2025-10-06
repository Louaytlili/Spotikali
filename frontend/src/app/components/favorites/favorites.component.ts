import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../core';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="favorites-root">
      <h3>Favorites</h3>
      <div *ngIf="items.length === 0">No saved favorites yet.</div>
      <ul>
        <li *ngFor="let t of items">
          <div class="fav-item">
            <img [src]="imgSrc(t)" alt="art" />
            <div class="meta">{{ t.title }}<div class="artist">{{ t.artist }}</div></div>
            <button (click)="remove(t)">Remove</button>
          </div>
        </li>
      </ul>
    </div>
  `,
  styles: [
    `
      .fav-item { display:flex; align-items:center; gap:8px; padding:8px; }
      .fav-item img { width:48px; height:48px; border-radius:6px; }
      .meta .artist { color:var(--muted); font-size:0.9rem; }
    `,
  ],
})
export class FavoritesComponent {
  private svc = inject(FavoritesService);
  items = this.svc.getAll();

  playFavorite(t: any) {
    // play via PlayerService if available
    try {
      const ps = (window as any).ng?.getInjector ? null : null; // no-op for SSR safety
    } catch {}
    // simply log for now
    console.log('play favorite', t.title);
  }

  remove(t: any) { this.svc.remove(t); this.items = this.svc.getAll(); }

  imgSrc(t: any) { return t?.coverUrl ?? (t as any)?.art ?? '/assets/profile.png'; }
}
