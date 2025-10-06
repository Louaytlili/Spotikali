import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  imageUrl: string;
  duration: number;
}

@Component({
  selector: 'app-player-track-info',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="track-info-container" [class.compact]="compact">
      <div class="track-cover">
        <img 
          [src]="track?.imageUrl || '/assets/covers/default.jpg'"
          [alt]="track?.title || 'No track'"
          class="cover-image"
          (click)="onCoverClick()"
          (error)="onImageError($event)"
          loading="lazy"
        />
      </div>
      
      <div class="track-details">
        <div class="track-title" 
             [title]="track?.title"
             (click)="onTitleClick()">
          {{ track?.title || 'No track selected' }}
        </div>
        <div class="track-artist" 
             [title]="track?.artist"
             (click)="onArtistClick()">
          {{ track?.artist || 'Unknown artist' }}
        </div>
      </div>

      <button 
        class="favorite-btn"
        [class.active]="isFavorited"
        (click)="toggleFavorite()"
        [attr.aria-label]="isFavorited ? 'Remove from favorites' : 'Add to favorites'"
        type="button"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            [attr.fill]="isFavorited ? '#1db954' : 'none'"
            [attr.stroke]="isFavorited ? '#1db954' : 'currentColor'"
            stroke-width="2" 
            stroke-linecap="round" 
            stroke-linejoin="round"
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          />
        </svg>
      </button>
    </div>
  `,
  styles: [`
    .track-info-container {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      flex: 1;
      max-width: 300px;
    }

    .track-cover {
      flex-shrink: 0;
      width: 56px;
      height: 56px;
      border-radius: 4px;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    .track-cover:hover {
      transform: scale(1.05);
    }

    .cover-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      background: #282828;
    }

    .track-details {
      min-width: 0;
      flex: 1;
    }

    .track-title {
      font-size: 14px;
      font-weight: 500;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .track-title:hover {
      color: #1db954;
      text-decoration: underline;
    }

    .track-artist {
      font-size: 12px;
      color: #b3b3b3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .track-artist:hover {
      color: #ffffff;
      text-decoration: underline;
    }

    .favorite-btn {
      background: none;
      border: none;
      padding: 8px;
      cursor: pointer;
      color: #b3b3b3;
      transition: all 0.2s ease;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .favorite-btn:hover {
      color: #1db954;
      background: rgba(29, 185, 84, 0.1);
      transform: scale(1.1);
    }

    .favorite-btn.active {
      color: #1db954;
    }

    .compact .track-info-container {
      max-width: 200px;
    }

    .compact .track-cover {
      width: 40px;
      height: 40px;
    }

    .compact .track-title {
      font-size: 13px;
    }

    .compact .track-artist {
      font-size: 11px;
    }

    @media (max-width: 768px) {
      .track-info-container {
        max-width: 180px;
      }
      
      .track-cover {
        width: 48px;
        height: 48px;
      }
      
      .track-title {
        font-size: 13px;
      }
      
      .track-artist {
        font-size: 11px;
      }
    }
  `]
})
export class PlayerTrackInfoComponent {
  @Input() track: Track | null = null;
  @Input() isFavorited = false;
  @Input() compact = false;

  @Output() coverClick = new EventEmitter<Track>();
  @Output() titleClick = new EventEmitter<Track>();
  @Output() artistClick = new EventEmitter<Track>();
  @Output() favoriteToggle = new EventEmitter<{ track: Track; isFavorited: boolean }>();

  onCoverClick(): void {
    if (this.track) {
      this.coverClick.emit(this.track);
    }
  }

  onTitleClick(): void {
    if (this.track) {
      this.titleClick.emit(this.track);
    }
  }

  onArtistClick(): void {
    if (this.track) {
      this.artistClick.emit(this.track);
    }
  }

  toggleFavorite(): void {
    if (this.track) {
      this.favoriteToggle.emit({
        track: this.track,
        isFavorited: !this.isFavorited
      });
    }
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = '/assets/covers/default.jpg';
  }
}