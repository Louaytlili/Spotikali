import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { LayoutPlayerComponent } from './layout/player/player.component';
import { ThemeService, ThemeToggleService } from './core';
import { ThemeToggleComponent } from './shared/components/theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, SidebarComponent, LayoutPlayerComponent, ThemeToggleComponent],
  template: `
    <div class="elite-app min-h-screen bg-gradient-to-br from-black to-gray-900 
                dark:from-black dark:to-gray-900 
                light:from-white light:to-gray-50 
                text-white dark:text-white light:text-gray-900
                transition-all duration-500 ease-in-out">
      <!-- Elite Sidebar -->
      <app-sidebar class="sidebar-area"></app-sidebar>
      
      <!-- Main Content Area -->
      <main class="main-content relative">
        <!-- Theme Toggle - Floating overlay -->
        <app-theme-toggle class="fixed top-4 right-4 z-20"></app-theme-toggle>
        
        <div class="demo-content">
          <section class="playlists-section mb-8">
            <div class="section-header flex justify-between items-center mb-4">
              <h2 class="text-2xl font-bold text-white dark:text-white light:text-gray-900
                         transition-colors duration-300">
                Featured Playlists
              </h2>
              <button class="show-all-btn px-4 py-2 rounded-full text-sm font-semibold
                             text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white
                             light:text-gray-600 light:hover:text-gray-900
                             hover:bg-gray-800/20 dark:hover:bg-gray-800/20 light:hover:bg-gray-200/50
                             transition-all duration-300 ease-in-out
                             transform hover:scale-105">
                Show all
              </button>
            </div>
            <div class="card-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 
                        gap-4 lg:gap-6">
              <div class="playlist-card group" *ngFor="let item of demoPlaylists; trackBy: trackPlaylist">
                <div class="cover-container relative rounded-lg overflow-hidden mb-4 
                            transform transition-all duration-300 ease-in-out
                            group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-green-500/20">
                  <img [src]="item.cover" [alt]="item.name" loading="lazy" 
                       class="w-full aspect-square object-cover" />
                  <div class="play-overlay absolute bottom-2 right-2 opacity-0 
                              transform translate-y-2 transition-all duration-300 ease-in-out
                              group-hover:opacity-100 group-hover:translate-y-0">
                    <button class="play-btn w-12 h-12 bg-green-500 hover:bg-green-400 
                                   rounded-full flex items-center justify-center
                                   text-black shadow-lg hover:shadow-xl
                                   transform transition-all duration-200 ease-in-out
                                   hover:scale-110 active:scale-95" 
                            (click)="playPlaylist(item)">
                      <svg width="16" height="16" viewBox="0 0 24 24" class="ml-0.5">
                        <path fill="currentColor" d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <div class="playlist-info">
                  <h3 class="playlist-title text-white dark:text-white light:text-gray-900
                             font-semibold text-sm mb-1 truncate
                             transition-colors duration-300">
                    {{item.name}}
                  </h3>
                  <p class="playlist-description text-gray-400 dark:text-gray-400 light:text-gray-600
                            text-xs line-clamp-2 transition-colors duration-300">
                    {{item.description}}
                  </p>
                </div>
              </div>
            </div>
          </section>
          
          <section class="recently-played-section mt-8">
            <div class="section-header flex justify-between items-center mb-4">
              <h2 class="text-2xl font-bold text-white dark:text-white light:text-gray-900
                         transition-colors duration-300">
                Recently Played
              </h2>
              <button class="show-all-btn px-4 py-2 rounded-full text-sm font-semibold
                             text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white
                             light:text-gray-600 light:hover:text-gray-900
                             hover:bg-gray-800/20 dark:hover:bg-gray-800/20 light:hover:bg-gray-200/50
                             transition-all duration-300 ease-in-out
                             transform hover:scale-105">
                Show all
              </button>
            </div>
            <div class="card-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 
                        gap-4 lg:gap-6">
              <div class="playlist-card group" *ngFor="let item of recentlyPlayed; trackBy: trackPlaylist">
                <div class="cover-container relative rounded-lg overflow-hidden mb-4 
                            transform transition-all duration-300 ease-in-out
                            group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-green-500/20">
                  <img [src]="item.cover" [alt]="item.name" loading="lazy" 
                       class="w-full aspect-square object-cover" />
                  <div class="play-overlay absolute bottom-2 right-2 opacity-0 
                              transform translate-y-2 transition-all duration-300 ease-in-out
                              group-hover:opacity-100 group-hover:translate-y-0">
                    <button class="play-btn w-12 h-12 bg-green-500 hover:bg-green-400 
                                   rounded-full flex items-center justify-center
                                   text-black shadow-lg hover:shadow-xl
                                   transform transition-all duration-200 ease-in-out
                                   hover:scale-110 active:scale-95" 
                            (click)="playPlaylist(item)">
                      <svg width="16" height="16" viewBox="0 0 24 24" class="ml-0.5">
                        <path fill="currentColor" d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <div class="playlist-info">
                  <h3 class="playlist-title text-white dark:text-white light:text-gray-900
                             font-semibold text-sm mb-1 truncate
                             transition-colors duration-300">
                    {{item.name}}
                  </h3>
                  <p class="playlist-description text-gray-400 dark:text-gray-400 light:text-gray-600
                            text-xs line-clamp-2 transition-colors duration-300">
                    {{item.description}}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <!-- Elite Enhanced Player at Bottom -->
      <app-layout-player class="player-area"></app-layout-player>
    </div>
  `,
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  protected readonly title = signal('Elite Spotikali');
  private theme = inject(ThemeService);
  private themeToggle = inject(ThemeToggleService);

  demoPlaylists = [
    { name: 'Today\'s Top Hits', description: 'The most played songs right now', cover: 'https://picsum.photos/200/200?random=1' },
    { name: 'RapCaviar', description: 'New music from established and emerging artists', cover: 'https://picsum.photos/200/200?random=2' },
    { name: 'All Out 2010s', description: 'The biggest songs of the 2010s', cover: 'https://picsum.photos/200/200?random=3' },
    { name: 'Rock Classics', description: 'Rock legends & epic songs that continue to inspire generations', cover: 'https://picsum.photos/200/200?random=4' },
    { name: 'Chill Hits', description: 'Kick back to the best new and recent chill hits', cover: 'https://picsum.photos/200/200?random=5' },
    { name: 'Peaceful Piano', description: 'Relax and indulge with beautiful piano pieces', cover: 'https://picsum.photos/200/200?random=6' }
  ];

  recentlyPlayed = [
    { name: 'Liked Songs', description: '42 liked songs', cover: 'https://picsum.photos/200/200?random=7' },
    { name: 'Discover Weekly', description: 'Your weekly mixtape of fresh music', cover: 'https://picsum.photos/200/200?random=8' },
    { name: 'Release Radar', description: 'Catch all the latest music from artists you follow', cover: 'https://picsum.photos/200/200?random=9' },
    { name: 'Daily Mix 1', description: 'Made for you', cover: 'https://picsum.photos/200/200?random=10' }
  ];

  ngOnInit() {
    // Initialize the elite theme
  }

  trackPlaylist(index: number, item: any): string {
    return item.name || index;
  }

  playPlaylist(playlist: any): void {
    // Removed console.log for production security
    // TODO: Integrate with player service
  }
}
