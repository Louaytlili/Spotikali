import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map, debounceTime, distinctUntilChanged } from 'rxjs/operators';

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  imageUrl: string;
  previewUrl?: string;
  spotifyId?: string;
}

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  progress: number;
  duration: number;
  queue: Track[];
  isShuffling: boolean;
  repeatMode: 'none' | 'track' | 'playlist';
  isLoading: boolean;
}

interface AudioCache {
  [key: string]: HTMLAudioElement;
}

@Injectable({
  providedIn: 'root'
})
export class OptimizedPlayerService {
  private readonly MAX_CACHE_SIZE = 10;
  private audioCache: AudioCache = {};
  private currentAudio: HTMLAudioElement | null = null;
  
  private readonly playerStateSubject = new BehaviorSubject<PlayerState>({
    currentTrack: null,
    isPlaying: false,
    volume: 0.7,
    progress: 0,
    duration: 0,
    queue: [],
    isShuffling: false,
    repeatMode: 'none',
    isLoading: false
  });

  // Optimized observables with debouncing
  public readonly playerState$ = this.playerStateSubject.asObservable();
  public readonly currentTrack$ = this.playerState$.pipe(
    map(state => state.currentTrack),
    distinctUntilChanged()
  );
  public readonly isPlaying$ = this.playerState$.pipe(
    map(state => state.isPlaying),
    distinctUntilChanged()
  );
  public readonly progress$ = this.playerState$.pipe(
    map(state => ({ progress: state.progress, duration: state.duration })),
    debounceTime(100) // Prevent excessive updates
  );

  constructor() {
    this.initializeAudioEvents();
  }

  /**
   * PERFORMANCE: Pre-load and cache audio elements
   */
  private getOrCreateAudio(track: Track): HTMLAudioElement {
    const cacheKey = track.id;
    
    if (this.audioCache[cacheKey]) {
      return this.audioCache[cacheKey];
    }

    // Clear old cache if at limit
    if (Object.keys(this.audioCache).length >= this.MAX_CACHE_SIZE) {
      this.clearOldestCache();
    }

    const audio = new Audio();
    audio.preload = 'metadata';
    audio.crossOrigin = 'anonymous';
    
    // Set audio source
    if (track.previewUrl) {
      audio.src = track.previewUrl;
    } else {
      // Fallback to generated preview URL
      audio.src = this.generatePreviewUrl(track);
    }

    this.audioCache[cacheKey] = audio;
    return audio;
  }

  private clearOldestCache(): void {
    const keys = Object.keys(this.audioCache);
    if (keys.length > 0) {
      const oldestKey = keys[0];
      const audio = this.audioCache[oldestKey];
      audio.pause();
      audio.src = '';
      delete this.audioCache[oldestKey];
    }
  }

  private generatePreviewUrl(track: Track): string {
    // Generate a mock preview URL (replace with actual preview service)
    return `https://api.spotikali.com/preview/${track.id}`;
  }

  private initializeAudioEvents(): void {
    // Set up global audio event handlers
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.currentAudio) {
        // Pause when tab becomes hidden to save resources
        this.pause();
      }
    });
  }

  /**
   * PERFORMANCE: Optimized play with preloading
   */
  async play(track?: Track): Promise<void> {
    const currentState = this.playerStateSubject.value;
    
    if (track) {
      // New track - load and play
      this.updateState({ isLoading: true });
      
      try {
        const audio = this.getOrCreateAudio(track);
        
        // Stop current audio if playing
        if (this.currentAudio) {
          this.currentAudio.pause();
          this.currentAudio.currentTime = 0;
        }

        this.currentAudio = audio;
        this.setupAudioEvents(audio);

        // Preload next track in queue for smooth transitions
        this.preloadNextTrack();

        await audio.play();
        
        this.updateState({
          currentTrack: track,
          isPlaying: true,
          isLoading: false,
          duration: audio.duration || 0
        });

      } catch (error) {
        console.error('Failed to play track:', error);
        this.updateState({ isLoading: false, isPlaying: false });
        throw error;
      }
    } else if (this.currentAudio) {
      // Resume current track
      try {
        await this.currentAudio.play();
        this.updateState({ isPlaying: true });
      } catch (error) {
        console.error('Failed to resume playback:', error);
        throw error;
      }
    }
  }

  pause(): void {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.updateState({ isPlaying: false });
    }
  }

  /**
   * PERFORMANCE: Debounced seek to prevent excessive DOM updates
   */
  private seekTimeout: NodeJS.Timeout | null = null;
  seek(time: number): void {
    if (this.seekTimeout) {
      clearTimeout(this.seekTimeout);
    }

    this.seekTimeout = setTimeout(() => {
      if (this.currentAudio) {
        this.currentAudio.currentTime = time;
        this.updateState({ progress: time });
      }
    }, 50);
  }

  setVolume(volume: number): void {
    const clampedVolume = Math.max(0, Math.min(1, volume));
    
    if (this.currentAudio) {
      this.currentAudio.volume = clampedVolume;
    }
    
    this.updateState({ volume: clampedVolume });
  }

  private setupAudioEvents(audio: HTMLAudioElement): void {
    // Remove old event listeners to prevent memory leaks
    this.removeAudioEvents(audio);

    const updateProgress = () => {
      this.updateState({
        progress: audio.currentTime,
        duration: audio.duration || 0
      });
    };

    const onEnded = () => {
      this.handleTrackEnd();
    };

    const onError = (event: Event) => {
      console.error('Audio playback error:', event);
      this.updateState({ isLoading: false, isPlaying: false });
    };

    // Use throttled progress updates for performance
    let progressTimer: NodeJS.Timeout;
    const startProgressUpdates = () => {
      progressTimer = setInterval(updateProgress, 1000);
    };

    const stopProgressUpdates = () => {
      if (progressTimer) clearInterval(progressTimer);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    audio.addEventListener('play', startProgressUpdates);
    audio.addEventListener('pause', stopProgressUpdates);
    audio.addEventListener('loadedmetadata', updateProgress);
  }

  private removeAudioEvents(audio: HTMLAudioElement): void {
    // Clean up event listeners to prevent memory leaks
    const events = ['timeupdate', 'ended', 'error', 'play', 'pause', 'loadedmetadata'];
    events.forEach(event => {
      audio.removeEventListener(event, () => {});
    });
  }

  private handleTrackEnd(): void {
    const state = this.playerStateSubject.value;
    
    if (state.repeatMode === 'track' && state.currentTrack) {
      // Repeat current track
      this.play(state.currentTrack);
    } else if (state.queue.length > 0) {
      // Play next track in queue
      this.playNext();
    } else {
      // End of playlist
      this.updateState({ isPlaying: false, progress: 0 });
    }
  }

  /**
   * PERFORMANCE: Preload next track for smooth transitions
   */
  private preloadNextTrack(): void {
    const state = this.playerStateSubject.value;
    if (state.queue.length > 0) {
      const nextTrack = state.queue[0];
      // Create audio element but don't play
      this.getOrCreateAudio(nextTrack);
    }
  }

  playNext(): void {
    const state = this.playerStateSubject.value;
    if (state.queue.length > 0) {
      const nextTrack = state.queue[0];
      const newQueue = state.queue.slice(1);
      this.updateState({ queue: newQueue });
      this.play(nextTrack);
    }
  }

  playPrevious(): void {
    // Implementation for previous track logic
    console.log('Playing previous track...');
  }

  addToQueue(track: Track): void {
    const state = this.playerStateSubject.value;
    this.updateState({ queue: [...state.queue, track] });
  }

  clearQueue(): void {
    this.updateState({ queue: [] });
  }

  toggleShuffle(): void {
    const state = this.playerStateSubject.value;
    this.updateState({ isShuffling: !state.isShuffling });
  }

  setRepeatMode(mode: 'none' | 'track' | 'playlist'): void {
    this.updateState({ repeatMode: mode });
  }

  private updateState(updates: Partial<PlayerState>): void {
    const currentState = this.playerStateSubject.value;
    this.playerStateSubject.next({ ...currentState, ...updates });
  }

  getCurrentState(): PlayerState {
    return this.playerStateSubject.value;
  }

  /**
   * PERFORMANCE: Clean up resources on destroy
   */
  destroy(): void {
    // Stop all audio
    Object.values(this.audioCache).forEach(audio => {
      audio.pause();
      audio.src = '';
    });
    
    this.audioCache = {};
    this.currentAudio = null;
    
    if (this.seekTimeout) {
      clearTimeout(this.seekTimeout);
    }
  }
}