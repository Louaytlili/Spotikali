
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="dashboard-page">
      <div class="dashboard-header">
        <h1>Welcome to Your Dashboard</h1>
        <p class="dashboard-subtitle">Here is an overview of your activity and stats.</p>
      </div>
      <div class="dashboard-content">
        <div class="dashboard-card">
          <h2>Recent Activity</h2>
          <ul>
            <li>Listened to <b>"Shape of You"</b> by Ed Sheeran</li>
            <li>Added <b>"Chill Vibes"</b> playlist</li>
            <li>Followed artist <b>Billie Eilish</b></li>
          </ul>
        </div>
        <div class="dashboard-card">
          <h2>Statistics</h2>
          <div class="stats-row">
            <div class="stat">
              <span class="stat-value">120</span>
              <span class="stat-label">Songs Played</span>
            </div>
            <div class="stat">
              <span class="stat-value">8</span>
              <span class="stat-label">Playlists</span>
            </div>
            <div class="stat">
              <span class="stat-value">5h 23m</span>
              <span class="stat-label">Listening Time</span>
            </div>
          </div>
        </div>
        <div class="dashboard-card">
          <h2>Recommended for You</h2>
          <ul>
            <li>"Blinding Lights" by The Weeknd</li>
            <li>"Levitating" by Dua Lipa</li>
            <li>"Peaches" by Justin Bieber</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {}
