import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UiSfxService {
  private ctx: AudioContext | null = null;
  constructor() {
    try { if (typeof window !== 'undefined' && (window as any).AudioContext) this.ctx = new (window as any).AudioContext(); } catch(e) { this.ctx = null; }
  }

  // Very small click tone using oscillator (no external files)
  play(type: 'click' | 'play' | 'error' = 'click') {
    if (!this.ctx) return;
    try {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type === 'error' ? 'sawtooth' : 'sine';
      o.frequency.value = type === 'play' ? 880 : (type === 'error' ? 220 : 1000);
      g.gain.value = 0.0001;
      o.connect(g); g.connect(this.ctx.destination);
      const now = this.ctx.currentTime;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      o.start(now); o.stop(now + 0.16);
    } catch(e) { /* ignore */ }
  }
}
