import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent } from '../profile/profile.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  template: `
    <aside class="sidebar panel">
      <app-profile class="profile" />

      <nav class="sidebar-nav">
        <a class="nav-link active" href="#">Home</a>
        <a class="nav-link" href="#">Search</a>
        <a class="nav-link" href="#">Your Library</a>
      </nav>

      <div class="library-list">
        <h4>Your Library</h4>
        <ul>
          <li>AI Beats</li>
          <li>Recently Played</li>
          <li>Saved Albums</li>
        </ul>
      </div>
    </aside>
    <!-- bottom nav for mobile -->
    <nav class="bottom-nav" aria-hidden="true">
      <button class="icon-only">🏠</button>
      <button class="icon-only">🔎</button>
      <button class="icon-only">🎵</button>
    </nav>
  `,
  styles: [`
    .sidebar { width:240px; display:flex; flex-direction:column; }
    .sidebar .library-list { margin-top:12px; color:var(--muted); }
    .sidebar .library-list ul { list-style:none; padding:0; margin:6px 0 0 0; display:flex; flex-direction:column; gap:6px; }
    .sidebar .library-list li { color:var(--muted); font-size:0.95rem; }
    .bottom-nav { display:none; position:fixed; left:0; right:0; bottom:0; height:60px; background:linear-gradient(180deg, rgba(18,18,18,0.95), rgba(10,10,10,0.9)); border-top:1px solid rgba(255,255,255,0.02); align-items:center; justify-content:space-around; }
    .bottom-nav .icon-only { background:transparent; border:none; color:var(--muted); font-size:20px; }
    @media (max-width: 768px) { .sidebar { display:none; } .bottom-nav { display:flex; } }
  `],
  imports: [CommonModule, ProfileComponent]
})
export class SidebarComponent {}
