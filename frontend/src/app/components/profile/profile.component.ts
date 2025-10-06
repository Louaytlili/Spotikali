import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <div class="profile panel glass">
      <div class="avatar-wrap">
        <img src="/assets/profile.png" alt="avatar" class="avatar" />
        <span class="avatar-glow"></span>
        <span class="premium-badge" aria-hidden="true">★</span>
      </div>
      <div class="profile-meta">
        <div class="name">NeoSynth</div>
        <div class="role">Premium</div>
      </div>
    </div>
  `,
  styles: [`
    .profile { display:flex; gap:12px; align-items:center; }
    .avatar-wrap { position:relative; width:64px; height:64px; }
    .avatar { width:64px; height:64px; border-radius:999px; object-fit:cover; border:2px solid rgba(255,255,255,0.06); }
    .avatar-glow { position:absolute; inset:0; border-radius:999px; box-shadow: 0 10px 30px rgba(29,185,84,0.18), 0 0 48px rgba(29,185,84,0.08); pointer-events:none; }
    .premium-badge { position:absolute; right:-6px; bottom:-6px; width:26px; height:26px; border-radius:999px; display:inline-flex; align-items:center; justify-content:center; background: linear-gradient(90deg, var(--neon-2), var(--neon-3)); color:#fff; font-size:12px; box-shadow: 0 6px 20px rgba(138,43,226,0.18); border:2px solid rgba(255,255,255,0.04); animation: pulse 2200ms infinite; }

    @keyframes pulse { 0% { transform: scale(0.96); opacity:0.9 } 50% { transform: scale(1.06); opacity:1 } 100% { transform: scale(0.96); opacity:0.9 } }

    .profile .name { font-weight:800; color:var(--text); font-family: var(--font-display); }
    .profile .role { color:var(--muted); font-size:0.86rem; }
  `],
})
export class ProfileComponent {}
