import { Injectable, signal, effect, inject } from '@angular/core';
import { ToastService } from './toast.service';
import type { Track } from '../models/track';

@Injectable({ providedIn: 'root' })
export class PlayerService {
  // non-destructive preview: a separate signal for previewed track index and track
  private audio: HTMLAudioElement | null = null;
  private _isPlaying = signal(false);
  private _volume = signal(80);
  private _currentIndex = signal(0);
  private _progress = signal(0);
  private _duration = signal(0);
  private _currentTimeSec = signal(0);
  private _shuffle = signal(false);
  private _repeat: 'off' | 'one' | 'all' = 'off';
  private _previewTrack = signal<Track | null>(null);
  private previewAudio: HTMLAudioElement | null = null;
  private toast = inject(ToastService);
  // WebAudio analyzer (optional)
  private audioCtx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private analyserData: Uint8Array | null = null;

  // sample playlist with demo public-domain mp3s (small files) for development
  private tracks: Track[] = [
    { id: '1', title: 'Dreams of the Neon Future', artist: 'CyberWave', album: 'Neon Tides', coverUrl: '/assets/library.png', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: '2', title: 'City Lights', artist: 'Neon Drive', album: 'City Nights', coverUrl: '/assets/library.png', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { id: '3', title: 'Soft Glitch', artist: 'AI Beats', album: 'LoFi Mix', coverUrl: '/assets/library.png', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  ];

  currentTitle = signal(this.tracks[0]?.title || '');
  currentArtist = signal(this.tracks[0]?.artist || '');
  currentCover = signal(this.tracks[0]?.coverUrl || this.tracks[0]?.art || '/assets/library.png');

  constructor() {
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      this.createAudio();
    }
  }

  private createAudio() {
    if (this.audio) return;
    try {
      this.audio = new Audio();

      this.audio.onplay = () => this._isPlaying.set(true);
      this.audio.onpause = () => this._isPlaying.set(false);
      this.audio.ontimeupdate = () => {
        if (this.audio && this.audio.duration) {
          this._currentTimeSec.set(Math.floor(this.audio.currentTime));
          this._duration.set(Math.floor(this.audio.duration));
          this._progress.set((this.audio.currentTime / this.audio.duration) * 100);
        }
      };
      this.audio.onloadedmetadata = () => {
        if (this.audio && this.audio.duration) this._duration.set(Math.floor(this.audio.duration));
      };
      this.audio.onended = () => {
        if (this._repeat === 'one') {
          if (this.audio) { this.audio.currentTime = 0; try { this.audio.play(); } catch(_){} }
          return;
        }
        this.next();
      };

      // persist volume changes to audio element
      effect(() => { if (this.audio) this.audio.volume = this._volume() / 100; });

      // attempt to initialize WebAudio analyser for visualizer
      try {
        if (typeof window !== 'undefined' && (window as any).AudioContext) {
          this.audioCtx = new (window as any).AudioContext();
          if (this.audioCtx) {
            const a = this.audioCtx.createAnalyser();
            a.fftSize = 256;
            this.analyser = a;
            this.analyserData = new Uint8Array(a.frequencyBinCount);
            // connect audio element source -> analyser -> destination (do not duplicate output)
            try {
              if (this.audio) {
                const src = this.audioCtx.createMediaElementSource(this.audio);
                src.connect(a);
                a.connect(this.audioCtx.destination);
              }
            } catch (e) {
              // createMediaElementSource may throw if audio is cross-origin without crossorigin set
              this.analyser = null;
              this.analyserData = null;
            }
          }
        }
      } catch (e) {
        // ignore WebAudio init errors
        this.audioCtx = null;
        this.analyser = null;
        this.analyserData = null;
      }
    } catch (e) {
      // audio not available in this environment
      this.audio = null;
    }
  }

  // Public signals/getters
  isPlaying() { return this._isPlaying(); }
  volume() { return this._volume(); }
  progress() { return this._progress(); }
  duration() { return this._duration(); }
  currentTime() { return this._currentTimeSec(); }
  shuffle() { return this._shuffle(); }
  currentTrackIndex() { return this._currentIndex(); }

  repeatMode() { return this._repeat; }

  toggleRepeat() {
    if (this._repeat === 'off') this._repeat = 'all';
    else if (this._repeat === 'all') this._repeat = 'one';
    else this._repeat = 'off';
  }

  // formatting helpers
  formatTime(s: number) {
    if (!isFinite(s) || s <= 0) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  }

  currentTimeFormatted() { return this.formatTime(this._currentTimeSec()); }
  durationFormatted() { return this.formatTime(this._duration()); }

  getPlaylist() { return this.tracks.slice(); }

  // Preview API: non-destructive preview of a Track
  previewTrack(track: Track | null) {
    this._previewTrack.set(track);
    // stop any existing previewAudio
    try {
      if (this.previewAudio) { this.previewAudio.pause(); this.previewAudio.src = ''; this.previewAudio = null; }
      if (track && track.src) {
        // create short-lived preview audio (low volume)
        this.previewAudio = new Audio();
        this.previewAudio.src = track.src;
        this.previewAudio.volume = Math.max(0.0, Math.min(0.2, this._volume() / 100));
        // try play, swallow autoplay errors
        const p = this.previewAudio.play();
        if (p && typeof p.then === 'function') p.catch(() => {/* ignore */});
      }
    } catch (e) {
      // show toast optionally
      try { this.toast.show('Preview not available', 'info'); } catch(_){}
    }
  }

  getPreview() { return this._previewTrack(); }

  // Play a single track immediately (replace queue with single track)
  playTrack(track: Track) {
    try {
      this.setTrackList([track], 0);
      this.play();
    } catch (e) {
      try { this.toast.show('Could not play track', 'error'); } catch(_){}
    }
  }

  // Play from provided playlist at given index (replace and start)
  playFromList(list: Track[], index: number) {
    try {
      this.setTrackList(list, index);
      this.play();
    } catch (e) {
      try { this.toast.show('Could not start playlist', 'error'); } catch(_){}
    }
  }

  // Queue a track (append) and notify
  queueTrack(track: Track) {
    try {
      this.addTrack(track);
      try { this.toast.show(`Added "${track.title}" to queue`, 'success', 2000); } catch(_){}
    } catch (e) { try { this.toast.show('Could not add to queue', 'error'); } catch(_){} }
  }

  private loadTrack(index: number) {
    if (index < 0 || index >= this.tracks.length) return;
    this._currentIndex.set(index);
    const t = this.tracks[index];
  this.currentTitle.set(t.title || '');
  this.currentArtist.set(t.artist || '');
  const cover = t.coverUrl || t.art || '/assets/library.png';
  this.currentCover.set(cover);
  try { if (typeof document !== 'undefined') document.documentElement.style.setProperty('--album-bg-url', `url('${cover}')`); } catch(e) {}
    if (this.audio && t.src) {
      try {
        this.audio.src = t.src;
        this.audio.load();
      } catch (e) {
        console.warn('Audio load failed', e);
      }
    } else if (this.audio) {
      this.audio.src = '';
    }
    this._progress.set(0);
  }

  togglePlay() {
    // ensure audio exists in browser
  if (!this.audio) { this._isPlaying.set(!this._isPlaying()); return; }
  if (this._isPlaying()) { this.audio.pause(); return; }
  if (!this.audio.src) { this._isPlaying.set(true); return; }
  try { this.audio.play(); } catch (e) { console.warn('Play failed', e); }
  }

  play() { this.togglePlay(); }
  pause() { if (this._isPlaying() && this.audio) this.audio.pause(); }

  next() {
    let nextIdx = this._currentIndex() + 1;
    if (this._shuffle()) {
      nextIdx = Math.floor(Math.random() * this.tracks.length);
    }
    if (nextIdx >= this.tracks.length) nextIdx = 0;
    this.loadTrack(nextIdx);
  if (this.audio && this.audio.src) try { this.audio.play(); } catch(e) { console.warn('Play failed', e); }
  }

  prev() {
    let prevIdx = this._currentIndex() - 1;
    if (prevIdx < 0) prevIdx = this.tracks.length - 1;
    this.loadTrack(prevIdx);
  if (this.audio && this.audio.src) try { this.audio.play(); } catch(e) { console.warn('Play failed', e); }
  }

  setVolume(v: number) { this._volume.set(Math.max(0, Math.min(100, v))); }

  seekToPercent(percent: number) {
    if (!this.audio || !this.audio.duration) return;
    this.audio.currentTime = (percent / 100) * this.audio.duration;
  }

  toggleShuffle() { this._shuffle.set(!this._shuffle()); }

  // set playlist and optionally start at a specific index
  // Replace playlist and optionally start at a specific index
  setTrackList(list: Track[], startIndex = 0) { this.tracks = list; this.loadTrack(Math.max(0, Math.min(startIndex, list.length - 1))); }

  // Append track to queue
  addTrack(track: Track) { this.tracks.push(track); }

  // Return the currently loaded track (or null if none)
  getCurrentTrack(): Track | null {
    const idx = this._currentIndex();
    return this.tracks && this.tracks.length > 0 ? this.tracks[idx] ?? null : null;
  }

  // Expose analyser snapshot for visualizers (returns null if not available)
  getAnalyserData(): Uint8Array | null {
    if (!this.analyser || !this.analyserData) return null;
    try {
  this.analyser.getByteFrequencyData(this.analyserData as any);
      return this.analyserData;
    } catch (e) {
      return null;
    }
  }

  // Resume AudioContext when user interacts (some browsers require gesture)
  resumeAudioContext() {
    try {
      if (this.audioCtx && this.audioCtx.state === 'suspended') this.audioCtx.resume();
    } catch (e) { /* ignore */ }
  }

  // Reorder tracks in the current playlist. If the current track is moved, update the current index accordingly.
  reorderTracks(fromIndex: number, toIndex: number) {
    if (fromIndex === toIndex) return;
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= this.tracks.length || toIndex >= this.tracks.length) return;
    const item = this.tracks.splice(fromIndex, 1)[0];
    this.tracks.splice(toIndex, 0, item);
    // adjust current index if necessary
    const cur = this._currentIndex();
    if (cur === fromIndex) this._currentIndex.set(toIndex);
    else if (fromIndex < cur && toIndex >= cur) this._currentIndex.set(cur - 1);
    else if (fromIndex > cur && toIndex <= cur) this._currentIndex.set(cur + 1);
  }

  // Get the audio element for external services (like visualizer)
  getAudioElement(): HTMLAudioElement | null {
    return this.audio;
  }
}
