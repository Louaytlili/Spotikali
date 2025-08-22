import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  imports: [CommonModule],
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
              <button class="icon-btn"><img src="/settings.png" alt="Settings" class="nav-img" /></button>
            </div>
          </div>
          <div class="plan-info">
            <span class="plan-label">Current plan: <span class="plan-badge">Free</span></span>
            <span class="credits-info">Remaining credits: 50</span>
          </div>
        </div>
      </div>
      <div class="div3 glowing-border">
        <div class="glowing-border-content sidebar-container">
          <div class="sidebar-navbar">
            <div class="nav-section library-section" 
                 [class.active]="activeSection === 'library'"
                 [class.expanded]="activeSection === 'library'"
                 (click)="setActiveSection('library')">
              <img src="/library.png" alt="Library" class="nav-section-icon" />
              <span class="nav-section-text" 
                    [class.visible]="activeSection === 'library'">Library</span>
            </div>
            <div class="nav-section search-section" 
                 [class.active]="activeSection === 'search'"
                 [class.expanded]="activeSection === 'search'"
                 (click)="setActiveSection('search')">
              <img src="/search.png" alt="Search" class="nav-section-icon" />
              <span class="nav-section-text" 
                    [class.visible]="activeSection === 'search'">Search</span>
            </div>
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
      <div class="div4 glowing-border">
        <div class="glowing-border-content">4</div>
      </div>
      <div class="div5 glowing-border">
        <div class="glowing-border-content">5</div>
      </div>
      <div class="div6 glowing-border">
        <div class="glowing-border-content">6</div>
      </div>
      <div class="div7 glowing-border">
        <div class="glowing-border-content">7</div>
      </div>
    </div>
  `
})
export class MainComponent implements OnInit {
  activeSection: 'library' | 'search' = 'library';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit() {
    // Only preload images in the browser, not during SSR
    if (isPlatformBrowser(this.platformId)) {
      const images = ['/settings.png', '/profile.png', '/library.png', '/search.png'];
      images.forEach(src => {
        const img = new Image();
        img.src = src;
      });
    }
  }

  setActiveSection(section: 'library' | 'search') {
    this.activeSection = section;
  }
} 