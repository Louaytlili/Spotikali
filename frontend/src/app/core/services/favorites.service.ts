import { Injectable } from '@angular/core';
import type { Track } from '../models/track';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly key = 'spotikali_favorites';

  getAll(): Track[] {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) as Track[] : [];
    } catch {
      return [];
    }
  }

  add(track: Track) {
    const list = this.getAll();
    if (!list.find((t) => t.title === track.title && t.artist === track.artist)) {
      list.unshift(track);
      try { localStorage.setItem(this.key, JSON.stringify(list)); } catch {}
    }
  }

  remove(track: Track) {
    const list = this.getAll().filter((t) => !(t.title === track.title && t.artist === track.artist));
    try { localStorage.setItem(this.key, JSON.stringify(list)); } catch {}
  }

  clear() {
    try { localStorage.removeItem(this.key); } catch {}
  }

  // Additional methods for enhanced player compatibility
  toggleFavorite(track: Track) {
    if (this.isFavorite(track)) {
      this.remove(track);
    } else {
      this.add(track);
    }
  }

  isFavorite(track: Track): boolean {
    const list = this.getAll();
    return list.some(t => t.title === track.title && t.artist === track.artist);
  }
}
