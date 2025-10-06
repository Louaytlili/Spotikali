import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-spot-demo',
  imports: [CommonModule],
  template: `
  <div class="min-h-screen text-[var(--text)] bg-[var(--bg)]">
    <!-- header -->
    <header class="h-16 flex items-center px-6 gap-4 border-b border-white/5 bg-gradient-to-b from-black/40">
      <div class="font-[Orbitron] text-xl text-[var(--green)]">Spotikali</div>
      <div class="flex-1">
        <input placeholder="Search for songs, artists, albums..."
          class="w-full h-10 rounded-full bg-white/5 px-4 text-sm outline-none placeholder:text-white/40" />
      </div>
      <div class="w-10 h-10 bg-white/5 rounded-full"></div>
    </header>

    <div class="grid grid-cols-[280px,1fr] gap-6 px-6 py-8">
      <!-- sidebar -->
      <aside class="hidden md:flex flex-col gap-6 w-[280px]">
        <div class="rounded-2xl p-4 bg-[var(--panel)]/60 border border-white/5 backdrop-blur-xl">
          <div class="flex items-center gap-3"><img src="/assets/profile.png" class="h-14 w-14 rounded-full"/>
            <div><div class="font-semibold">NeoSynth</div><div class="text-xs text-white/60">Premium</div></div>
          </div>
        </div>
        <nav class="space-y-1">
          <div class="px-3 py-2 rounded-xl hover:bg-white/5">Home</div>
          <div class="px-3 py-2 rounded-xl hover:bg-white/5">Search</div>
          <div class="px-3 py-2 rounded-xl hover:bg-white/5">Your Library</div>
        </nav>
      </aside>

      <!-- main -->
      <main>
        <section class="mb-8">
          <h2 class="text-2xl font-semibold">For you</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4">
            <div *ngFor="let p of playlists" class="rounded-2xl p-3 bg-[var(--panel)]/60 border border-white/5">
              <img [src]="p.cover" class="rounded-xl h-44 w-full object-cover mb-3" />
              <div class="font-semibold">{{p.title}}</div>
              <div class="text-xs text-white/60">{{p.by}}</div>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-xl font-semibold mb-3">Top tracks</h2>
          <div class="space-y-2">
            <div *ngFor="let t of tracks" class="grid grid-cols-[56px,1fr,120px,48px] items-center gap-4 px-3 py-2 rounded-lg hover:bg-white/5">
              <img [src]="t.cover" class="h-12 w-12 rounded-md object-cover"/>
              <div class="min-w-0">
                <div class="font-medium truncate">{{t.title}}</div>
                <div class="text-xs text-white/60 truncate">{{t.artist}}</div>
              </div>
              <div class="text-xs text-white/50">{{t.album}}</div>
              <div class="text-xs text-white/60 text-right">{{toMin(t.duration)}}</div>
            </div>
          </div>
        </section>
      </main>
    </div>

    <!-- player dock -->
    <footer class="h-[120px] fixed bottom-4 left-6 right-6 rounded-2xl bg-[var(--panel)]/70 backdrop-blur-2xl border border-white/5 flex items-center px-6">
      <div class="flex items-center gap-4 min-w-0">
        <img [src]="tracks[0].cover" class="h-16 w-16 rounded-md"/>
        <div class="min-w-0">
          <div class="font-semibold">{{tracks[0].title}}</div>
          <div class="text-xs text-white/60">{{tracks[0].artist}}</div>
        </div>
      </div>
      <div class="flex-1 flex flex-col items-center">
        <div class="flex items-center gap-4">
          <div class="p-2 rounded-full hover:bg-white/10">⏮</div>
          <div class="h-12 w-12 rounded-full bg-[var(--green)] flex items-center justify-center text-black">▶</div>
          <div class="p-2 rounded-full hover:bg-white/10">⏭</div>
        </div>
        <div class="mt-3 w-full flex justify-center"><div class="w-[70vw] max-w-[560px] h-2 bg-white/10 rounded-full"><div class="h-2 rounded-full bg-gradient-to-r from-[var(--green)] to-[var(--cyan)]" style="width:18%"></div></div></div>
      </div>
  <div class="w-44 flex items-center justify-end gap-4">
  <div class="opacity-70" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M3 10v4h4l5 5V5L7 10H3z"/></svg></div>
        <input type="range" min="0" max="1" step="0.01" value="0.75" class="w-36" />
      </div>
    </footer>
  </div>
  `,
})
export class SpotikaliDemoComponent {
  playlists = [
    { id:'pl_neo', title:'NeoSynth Mix', cover:'/assets/covers/neosynth.jpg', by:'AI Curated' },
    { id:'pl_focus', title:'Deep Focus 2030', cover:'/assets/covers/focus.jpg', by:'Curated' },
    { id:'pl_lofi', title:'Lo-Fi Robots', cover:'/assets/covers/lofi.jpg', by:'User' },
    { id:'pl_wave', title:'CyberWave 2.1', cover:'/assets/covers/wave.jpg', by:'AI Curated' },
    { id:'pl_hop', title:'Glitch-Hop Essentials', cover:'/assets/covers/hop.jpg', by:'Editorial' },
  ];
  tracks = [
    { id:'t1', title:'Dreams of the Neon Future', artist:'CyberWave', album:'Hyperdrive', cover:'/assets/covers/neosynth.jpg', duration:221 },
    { id:'t2', title:'Chrome Skies', artist:'Aurora Pulse', album:'Night Runner', cover:'/assets/covers/wave.jpg', duration:198 },
    { id:'t3', title:'Lofi Droids', artist:'Robot Kid', album:'Idle Loops', cover:'/assets/covers/lofi.jpg', duration:244 },
  ];

  toMin(s:number){ const m=Math.floor(s/60), r=(s%60).toString().padStart(2,'0'); return `${m}:${r}`; }
}
