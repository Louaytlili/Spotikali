import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <div class="profile panel glass">
      <div class="avatar-wrap">
        <img src="/assets/profile.png" alt="avatar" class="avatar" />
        <span class="avatar-glow"></span>
      </div>
      <div class="profile-meta">
        <div class="name">NeoSynth</div>
        <div class="role">Premium</div>
      </div>
    </div>
  `,
  styles: [`
    .profile { display:flex; gap:12px; align-items:center; }
    .avatar-wrap { position:relative; width:56px; height:56px; }
    .avatar { width:56px; height:56px; border-radius:999px; object-fit:cover; border:2px solid rgba(255,255,255,0.06); }
    .avatar-glow { position:absolute; inset:0; border-radius:999px; box-shadow: 0 6px 18px rgba(29,185,84,0.18), 0 0 30px rgba(29,185,84,0.08); pointer-events:none; }
    .profile .name { font-weight:800; color:var(--text); font-family: var(--font-display); }
    .profile .role { color:var(--muted); font-size:0.86rem; }
  `],
})
export class ProfileComponent {}
