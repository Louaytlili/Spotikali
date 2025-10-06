import { Component } from '@angular/core';
import { QueueService } from '../../core/services/queue.service';
import { CommonModule } from '@angular/common';
import { ProfileComponent } from '../profile/profile.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  template: `
    <aside class="sidebar panel neosynth-sidebar" role="navigation" aria-label="Primary">
      <div class="sidebar-top">
        <div class="brand">
          <div class="brand-logo" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3v10.55A4 4 0 1014 17V7h4V3h-6z"></path></svg>
          </div>
          <div class="brand-wordmark neon-text">Spotikali</div>
        </div>

  <nav class="sidebar-nav" aria-label="Main">
          <a class="nav-link active" href="#">
            <img src="/assets/icons/home.svg" class="icon" alt="Home" aria-hidden="true" />
            <span class="label">Home</span>
          </a>
          <a class="nav-link" href="#">
            <img src="/assets/icons/search.svg" class="icon" alt="Search" aria-hidden="true" />
            <span class="label">Search</span>
          </a>
          <a class="nav-link" href="#">
            <img src="/assets/icons/library.svg" class="icon" alt="Library" aria-hidden="true" />
            <span class="label">Your Library</span>
          </a>
  </nav>

        <div class="library-list" aria-label="Quick library">
          <h4 class="section-title">Your Library</h4>
          <div class="library-covers">
            <img src="/assets/library.png" alt="cover" />
            <img src="/assets/library.png" alt="cover" />
            <img src="/assets/library.png" alt="cover" />
            <img src="/assets/library.png" alt="cover" />
          </div>
        </div>
      </div>

      <div class="sidebar-footer">
        <button class="queue-btn" aria-label="Open queue" (click)="queue.toggle()">☰</button>
        <app-profile class="profile-footer" />
      </div>
    </aside>
  <!-- bottom nav removed per request; mobile navigation stays via sidebar icons and header -->
  `,
  styles: [`
  /* NeoSynth sidebar overrides (now Spotify-like) */
  .neosynth-sidebar { width:240px; display:flex; flex-direction:column; padding:18px; gap:14px; box-sizing:border-box; }
    .neosynth-sidebar .sidebar-top { display:flex; flex-direction:column; gap:18px; }

    .brand { display:flex; align-items:center; gap:12px; margin-bottom:4px; }
    .brand-logo { width:44px; height:44px; display:flex; align-items:center; justify-content:center; font-size:20px; border-radius:12px; background: linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border:1px solid rgba(255,255,255,0.03); box-shadow: 0 8px 30px rgba(29,185,84,0.06); }
    .brand-wordmark { font-family: var(--font-display); font-weight:800; font-size:1.05rem; letter-spacing:0.6px; }

    .sidebar-nav { display:flex; flex-direction:column; gap:6px; }
    .sidebar-nav .nav-link { display:flex; align-items:center; gap:10px; padding:10px; border-radius:10px; color:var(--muted); text-decoration:none; transition: all 180ms ease; }
    .sidebar-nav .nav-link .icon { font-size:18px; width:28px; display:inline-flex; align-items:center; justify-content:center; }
    .sidebar-nav .nav-link .label { font-weight:700; color:inherit; }
  .sidebar-nav .nav-link:hover { color:var(--text); transform: translateX(6px); box-shadow: 0 8px 24px rgba(29,185,84,0.06); background: rgba(255,255,255,0.02); }
  .sidebar-nav .nav-link.active { color:var(--text); background: rgba(29,185,84,0.04); border-left:4px solid var(--spotify-green); padding-left:6px; }

    .library-list { margin-top:6px; }
    .library-list .section-title { color:var(--muted); font-size:0.9rem; margin-bottom:8px; }
    .library-covers { display:flex; gap:8px; }
    .library-covers img { width:44px; height:44px; border-radius:8px; object-fit:cover; border:1px solid rgba(255,255,255,0.03); box-shadow: 0 8px 22px rgba(0,0,0,0.6); transition: transform 180ms ease, box-shadow 180ms ease; }
    .library-covers img:hover { transform: translateY(-6px) scale(1.04); box-shadow: 0 18px 40px rgba(0,0,0,0.6), 0 0 18px rgba(29,185,84,0.06); }

  .sidebar-footer { margin-top:auto; position:sticky; bottom:18px; display:flex; gap:8px; align-items:center; }
  .profile-footer { display:block; flex:1; }
  .queue-btn { background:transparent; border:1px solid rgba(255,255,255,0.03); color:var(--muted); padding:8px; border-radius:8px; }

    /* mobile fallback */
    @media (max-width: 768px) { .neosynth-sidebar { display:none; } }
  `],
  imports: [CommonModule, ProfileComponent],
})
export class SidebarComponent { constructor(public queue: QueueService) {} }
