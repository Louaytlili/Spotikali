import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { PlayerComponent } from '../components/player/player.component';
import { NowPlayingComponent } from '../components/now-playing/now-playing.component';
import { PlaylistsComponent } from '../components/playlists/playlists.component';
import { FavoritesComponent } from '../components/favorites/favorites.component';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, PlayerComponent, NowPlayingComponent, PlaylistsComponent, FavoritesComponent],
  template: `
    <div class="parent">
      <div class="div1 glowing-border">
        <div class="glowing-border-content user-profile-section">
          <div class="top-row">
            <div class="user-info">
              <div class="profile-picture-placeholder"></div>
              <span class="greeting-text">Hello, TESTUSER</span>
            </div>
            <div class="action-buttons">
              <button class="icon-btn">
                <img src="/settings.png" alt="Settings" class="nav-img" />
              </button>
            </div>
          </div>
          <div class="plan-info">
            <span class="plan-label"
              >Current plan: <span class="plan-badge">Free</span></span
            >
            <span class="credits-info">Remaining credits: 50</span>
          </div>
        </div>
      </div>
      <div class="div3 glowing-border">
        <div class="glowing-border-content sidebar-container">
          <div class="sidebar-navbar">
            <button
              class="nav-section library-section"
              [class.active]="activeSection === 'library'"
              [class.expanded]="activeSection === 'library'"
              (click)="setActiveSection('library')"
              (keydown.enter)="setActiveSection('library')"
              (keydown.space)="setActiveSection('library')"
            >
              <img src="/library.png" alt="Library" class="nav-section-icon" />
              <span
                class="nav-section-text"
                [class.visible]="activeSection === 'library'"
                >Library</span
              >
            </button>
            <button
              class="nav-section search-section"
              [class.active]="activeSection === 'search'"
              [class.expanded]="activeSection === 'search'"
              (click)="setActiveSection('search')"
              (keydown.enter)="setActiveSection('search')"
              (keydown.space)="setActiveSection('search')"
            >
              <img src="/search.png" alt="Search" class="nav-section-icon" />
              <span
                class="nav-section-text"
                [class.visible]="activeSection === 'search'"
                >Search</span
              >
            </button>
          </div>
          <div class="sidebar-content">
            <div *ngIf="activeSection === 'library'" class="content-section">
              <h3>Your Library</h3>
              <p>Your playlists and saved music will appear here</p>
            </div>
            <div *ngIf="activeSection === 'search'" class="content-section">
              <h3>Search</h3>
              <p>Search for songs, artists, and albums</p>
            </div>
          </div>
        </div>
      </div>

      <!-- NOW PLAYING / MAIN CONTENT (modular) -->
      <div class="div4 glowing-border">
        <div class="glowing-border-content">
          <app-now-playing></app-now-playing>
        </div>
      </div>

      <!-- PLAYLISTS / QUEUE (modular) -->
      <div class="div5 glowing-border">
        <div class="glowing-border-content">
          <app-playlists></app-playlists>
        </div>
      </div>

      <!-- RECOMMENDATIONS / FAVORITES -->
      <div class="div6 glowing-border">
        <div class="glowing-border-content">
          <app-favorites></app-favorites>
        </div>
      </div>

      <!-- MINI PLAYER / CONTEXT -->
      <div class="div7 glowing-border">
        <div class="glowing-border-content mini-player">
          <app-player></app-player>
        </div>
      </div>
    </div>
  `,
})
export class MainComponent implements OnInit {
  activeSection: 'library' | 'search' = 'library';

  private platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const images = [
        '/settings.png',
        '/profile.png',
        '/library.png',
        '/search.png',
      ];
      images.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }
  }

  setActiveSection(section: 'library' | 'search') {
    this.activeSection = section;
  }

  onPlay() { console.log('play'); }
  onPause() { console.log('pause'); }
  onNext() { console.log('next'); }
  onPrev() { console.log('prev'); }
  onShuffle(on: boolean) { console.log('shuffle', on); }
}
