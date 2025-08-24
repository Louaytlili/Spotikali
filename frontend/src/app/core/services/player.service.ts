import { Injectable, signal, effect } from '@angular/core';

export interface Track {
  title: string;
  artist: string;
  art: string;
  src?: string; // optional placeholder
}

@Injectable({ providedIn: 'root' })
export class PlayerService {
  private audio: HTMLAudioElement | null = null;
  private _isPlaying = signal(false);
  private _volume = signal(80);
  private _currentIndex = signal(0);
  private _progress = signal(0);
  private _duration = signal(0);
  private _currentTimeSec = signal(0);
  private _shuffle = signal(false);
  private _repeat: 'off' | 'one' | 'all' = 'off';

  // sample playlist
  private tracks: Track[] = [
    { title: 'Shape of You', artist: 'Ed Sheeran', art: '/profile.png', src: '' },
    { title: 'Blinding Lights', artist: 'The Weeknd', art: '/profile.png', src: '' },
    { title: 'Levitating', artist: 'Dua Lipa', art: '/profile.png', src: '' },
  ];

  currentTitle = signal(this.tracks[0].title);
  currentArtist = signal(this.tracks[0].artist);
  currentArt = signal(this.tracks[0].art);

  constructor() {
    // Only initialize audio in browser environment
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
        // handle repeat-one
        if (this._repeat === 'one') {
          if (this.audio) { this.audio.currentTime = 0; this.audio.play(); }
          return;
        }
        this.next();
      };

      // persist volume changes to audio element
      effect(() => {
        if (this.audio) this.audio.volume = this._volume() / 100;
      });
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

  private loadTrack(index: number) {
    if (index < 0 || index >= this.tracks.length) return;
    this._currentIndex.set(index);
    const t = this.tracks[index];
    this.currentTitle.set(t.title);
    this.currentArtist.set(t.artist);
    this.currentArt.set(t.art);
    if (this.audio && t.src) {
      this.audio.src = t.src;
      this.audio.load();
    } else if (this.audio) {
      // no source provided; clear audio
      this.audio.src = '';
    }
    this._progress.set(0);
  }

  togglePlay() {
    // ensure audio exists in browser
    if (!this.audio) {
      // running in browser but no source -> toggle UI play state only
      this._isPlaying.set(!this._isPlaying());
      return;
    }

    if (this._isPlaying()) {
      this.audio.pause();
    } else {
      if (!this.audio.src) {
        // nothing to play - mark playing for UI only
        this._isPlaying.set(true);
        return;
      }
      this.audio.play();
    }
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
    if (this.audio && this.audio.src) this.audio.play();
  }

  prev() {
    let prevIdx = this._currentIndex() - 1;
    if (prevIdx < 0) prevIdx = this.tracks.length - 1;
    this.loadTrack(prevIdx);
    if (this.audio && this.audio.src) this.audio.play();
  }

  setVolume(v: number) { this._volume.set(Math.max(0, Math.min(100, v))); }

  seekToPercent(percent: number) {
    if (!this.audio || !this.audio.duration) return;
    this.audio.currentTime = (percent / 100) * this.audio.duration;
  }

  toggleShuffle() { this._shuffle.set(!this._shuffle()); }

  setTrackList(list: Track[]) { this.tracks = list; this.loadTrack(0); }

  addTrack(track: Track) { this.tracks.push(track); }

  // Return the currently loaded track (or null if none)
  getCurrentTrack(): Track | null {
    const idx = this._currentIndex();
    return this.tracks && this.tracks.length > 0 ? this.tracks[idx] ?? null : null;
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
}
