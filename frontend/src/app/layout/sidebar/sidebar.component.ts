import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogoComponent } from '../../shared/components/logo/logo.component';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [CommonModule, LogoComponent],
  template: `
  <div class="elite-sidebar bg-gradient-to-b from-black to-gray-900 dark:from-black dark:to-gray-900
              light:from-white light:to-gray-50 transition-all duration-300 ease-in-out">
    <!-- Elite Logo Section -->
    <div class="logo-section p-6 border-b border-gray-800 dark:border-gray-800 light:border-gray-200">
      <app-logo 
        [iconSize]="'28'" 
        [showText]="true" 
        containerClass="cursor-pointer"
        textClass="text-xl font-bold">
      </app-logo>
    </div>

    <!-- Elite Navigation -->
    <nav class="main-nav p-4">
      <ul class="space-y-2">
        <li class="nav-item group" [class.active]="activeSection === 'home'" (click)="setActive('home')">
          <a class="flex items-center gap-4 p-3 rounded-lg transition-all duration-300 ease-in-out
                    text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white
                    light:text-gray-600 light:hover:text-gray-900
                    hover:bg-gray-800/50 dark:hover:bg-gray-800/50 light:hover:bg-gray-100
                    group-hover:translate-x-1 cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" class="transition-transform duration-300 group-hover:scale-110">
              <path fill="currentColor" d="M12.97 2.59a1.5 1.5 0 0 0-1.94 0l-7.5 6.363A1.5 1.5 0 0 0 3 10.097V19.5A1.5 1.5 0 0 0 4.5 21h4.75a.75.75 0 0 0 .75-.75V14h4v6.25c0 .414.336.75.75.75H19.5a1.5 1.5 0 0 0 1.5-1.5v-9.403a1.5 1.5 0 0 0-.53-1.144l-7.5-6.363z"/>
            </svg>
            <span class="font-medium">Home</span>
          </a>
        </li>
        <li class="nav-item group" [class.active]="activeSection === 'search'" (click)="setActive('search')">
          <a class="flex items-center gap-4 p-3 rounded-lg transition-all duration-300 ease-in-out
                    text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white
                    light:text-gray-600 light:hover:text-gray-900
                    hover:bg-gray-800/50 dark:hover:bg-gray-800/50 light:hover:bg-gray-100
                    group-hover:translate-x-1 cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" class="transition-transform duration-300 group-hover:scale-110">
              <path fill="currentColor" d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.058l4.353 4.353a1 1 0 1 0 1.414-1.414l-4.344-4.344a9.157 9.157 0 0 0 2.077-5.815c0-5.14-4.226-9.28-9.407-9.28zm-7.407 9.279c0-4.006 3.302-7.28 7.407-7.28s7.407 3.274 7.407 7.28-3.302 7.279-7.407 7.279-7.407-3.273-7.407-7.28z"/>
            </svg>
            <span class="font-medium">Search</span>
          </a>
        </li>
        <li class="nav-item group" [class.active]="activeSection === 'library'" (click)="setActive('library')">
          <a class="flex items-center gap-4 p-3 rounded-lg transition-all duration-300 ease-in-out
                    text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white
                    light:text-gray-600 light:hover:text-gray-900
                    hover:bg-gray-800/50 dark:hover:bg-gray-800/50 light:hover:bg-gray-100
                    group-hover:translate-x-1 cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" class="transition-transform duration-300 group-hover:scale-110">
              <path fill="currentColor" d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1.5.866l6-3a1 1 0 0 0 0-1.732l-6-3zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z"/>
            </svg>
            <span class="font-medium">Your Library</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Elite Quick Actions -->
    <div class="quick-actions">
      <button class="create-btn">
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
        </svg>
        Create Playlist
      </button>
      <button class="liked-btn">
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        Liked Songs
      </button>
    </div>

    <!-- Elite Playlists Section -->
    <div class="playlists-section">
      <div class="section-header">
        <h4>Made for You</h4>
        <button class="show-all">Show all</button>
      </div>
      <ul class="playlists-list">
        <li class="playlist-item" *ngFor="let playlist of featuredPlaylists; trackBy: trackPlaylist" 
            (click)="selectPlaylist(playlist)">
          <div class="playlist-cover">
            <img [src]="playlist.coverUrl" [alt]="playlist.name" />
          </div>
          <div class="playlist-info">
            <span class="playlist-name">{{playlist.name}}</span>
            <span class="playlist-meta">{{playlist.trackCount}} songs</span>
          </div>
        </li>
      </ul>

      <div class="section-header">
        <h4>Recently Created</h4>
      </div>
      <ul class="playlists-list">
        <li class="playlist-item" *ngFor="let playlist of userPlaylists; trackBy: trackPlaylist"
            (click)="selectPlaylist(playlist)">
          <div class="playlist-cover">
            <img [src]="playlist.coverUrl" [alt]="playlist.name" />
          </div>
          <div class="playlist-info">
            <span class="playlist-name">{{playlist.name}}</span>
            <span class="playlist-meta">{{playlist.trackCount}} songs</span>
          </div>
        </li>
      </ul>
    </div>
  </div>
  `,
  styles: [`
    .elite-sidebar {
      height: 100vh;
      background: linear-gradient(180deg, #000000 0%, #121212 100%);
      padding: 24px 16px;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      border-right: 1px solid rgba(255, 255, 255, 0.1);
    }

    /* Elite Logo Section */
    .logo-section {
      margin-bottom: 32px;
      animation: fadeInDown 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 700;
      font-size: 20px;
      color: #ffffff;
      padding: 8px 0;
    }

    .logo svg {
      color: #1db954;
      transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .logo:hover svg {
      transform: scale(1.1) rotate(5deg);
    }

    /* Elite Main Navigation */
    .main-nav {
      margin-bottom: 32px;
      animation: fadeInLeft 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) 0.1s both;
    }

    .main-nav ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 16px;
      margin: 4px 0;
      border-radius: 8px;
      color: #b3b3b3;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.25, 0.1, 0.25, 1);
      position: relative;
      overflow: hidden;
    }

    .nav-item::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(29, 185, 84, 0.1) 0%, rgba(29, 185, 84, 0.05) 100%);
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    .nav-item:hover::before {
      opacity: 1;
    }

    .nav-item:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.05);
      transform: translateX(4px);
    }

    .nav-item.active {
      color: #1db954;
      background: rgba(29, 185, 84, 0.1);
    }

    .nav-item svg {
      transition: transform 0.2s ease;
    }

    .nav-item:hover svg {
      transform: scale(1.1);
    }

    /* Elite Quick Actions */
    .quick-actions {
      margin-bottom: 24px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: fadeInUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) 0.2s both;
    }

    .create-btn,
    .liked-btn {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      border: none;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.05);
      color: #b3b3b3;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      font-size: 14px;
    }

    .create-btn:hover,
    .liked-btn:hover {
      background: rgba(29, 185, 84, 0.1);
      color: #1db954;
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(29, 185, 84, 0.2);
    }

    /* Elite Playlists Section */
    .playlists-section {
      flex: 1;
      animation: fadeInUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) 0.3s both;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .section-header h4 {
      font-size: 16px;
      font-weight: 700;
      color: #ffffff;
      margin: 0;
    }

    .show-all {
      background: none;
      border: none;
      color: #b3b3b3;
      font-size: 12px;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .show-all:hover {
      color: #ffffff;
    }

    .playlists-list {
      list-style: none;
      padding: 0;
      margin: 0 0 32px 0;
    }

    .playlist-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 12px;
      margin: 2px 0;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.25, 0.1, 0.25, 1);
    }

    .playlist-item:hover {
      background: rgba(255, 255, 255, 0.05);
      transform: translateX(2px);
    }

    .playlist-cover {
      width: 48px;
      height: 48px;
      border-radius: 6px;
      overflow: hidden;
      flex-shrink: 0;
    }

    .playlist-cover img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.25s ease;
    }

    .playlist-item:hover .playlist-cover img {
      transform: scale(1.05);
    }

    .playlist-info {
      flex: 1;
      min-width: 0;
    }

    .playlist-name {
      display: block;
      font-weight: 500;
      color: #ffffff;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: color 0.2s ease;
    }

    .playlist-item:hover .playlist-name {
      color: #1db954;
    }

    .playlist-meta {
      display: block;
      font-size: 12px;
      color: #b3b3b3;
      margin-top: 2px;
    }

    /* Enhanced animations */
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeInLeft {
      from { opacity: 0; transform: translateX(-20px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Scrollbar styling */
    .elite-sidebar::-webkit-scrollbar {
      width: 8px;
    }

    .elite-sidebar::-webkit-scrollbar-track {
      background: transparent;
    }

    .elite-sidebar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;
    }

    .elite-sidebar::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  `]
})
export class SidebarComponent { 
  activeSection = 'home';

  featuredPlaylists = [
    { id: 1, name: 'Discover Weekly', trackCount: 30, coverUrl: 'https://picsum.photos/48/48?random=1' },
    { id: 2, name: 'Release Radar', trackCount: 25, coverUrl: 'https://picsum.photos/48/48?random=2' },
    { id: 3, name: 'Daily Mix 1', trackCount: 50, coverUrl: 'https://picsum.photos/48/48?random=3' },
  ];

  userPlaylists = [
    { id: 4, name: 'Chill Vibes', trackCount: 42, coverUrl: 'https://picsum.photos/48/48?random=4' },
    { id: 5, name: 'Workout Mix', trackCount: 28, coverUrl: 'https://picsum.photos/48/48?random=5' },
    { id: 6, name: 'Coding Mode', trackCount: 67, coverUrl: 'https://picsum.photos/48/48?random=6' },
    { id: 7, name: 'Late Night Jazz', trackCount: 33, coverUrl: 'https://picsum.photos/48/48?random=7' },
  ];

  setActive(section: string) {
    this.activeSection = section;
  }

  selectPlaylist(playlist: any) {
    // Playlist selected - logged securely
  }

  trackPlaylist(index: number, playlist: any) {
    return playlist.id;
  }
}
