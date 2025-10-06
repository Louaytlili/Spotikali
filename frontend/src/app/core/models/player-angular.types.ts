// Angular-compatible interfaces converted from React types
export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  duration: number; // in seconds
  url: string;
  isLiked?: boolean;
  lyrics?: string;
  genre?: string;
  year?: number;
  audioUrl?: string; // Additional field for compatibility
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number; // 0-1
  isMuted: boolean;
  isShuffled: boolean;
  repeatMode: 'off' | 'track' | 'playlist';
  isLoading: boolean;
  bufferedTime: number;
  hasError?: boolean;
  errorMessage?: string | null;
}

export interface PlaylistState {
  queue: Track[];
  currentIndex: number;
  history: Track[];
  shuffleMode: boolean;
  repeatMode: 'none' | 'one' | 'all';
}

export interface UIState {
  isQueueVisible: boolean;
  isLyricsVisible: boolean;
  isVolumeControlVisible: boolean;
  isMobileLayout: boolean;
}

export type RepeatMode = 'none' | 'one' | 'all';
export type VolumeIconType = 'muted' | 'low' | 'medium' | 'high';

// Angular Component Input/Output interfaces
export interface PlayerControlsInputs {
  isPlaying: boolean;
  isLoading: boolean;
  shuffleMode: boolean;
  repeatMode: RepeatMode;
  compact?: boolean;
  disabled?: boolean;
}

export interface PlayerControlsOutputs {
  playPause: void;
  next: void;
  previous: void;
  shuffle: void;
  repeat: void;
}

export interface ProgressBarInputs {
  currentTime: number;
  duration: number;
  bufferedTime: number;
  compact?: boolean;
  disabled?: boolean;
}

export interface ProgressBarOutputs {
  seek: number;
}

export interface VolumeControlInputs {
  volume: number;
  isMuted: boolean;
  disabled?: boolean;
}

export interface VolumeControlOutputs {
  volumeChange: number;
  mute: void;
}

export interface TrackInfoInputs {
  track: Track | null;
  isPlaying: boolean;
  compact?: boolean;
}

export interface TrackInfoOutputs {
  like: string;
  addToPlaylist: string;
}

export interface QueueInputs {
  queue: Track[];
  currentIndex: number;
  isVisible: boolean;
}

export interface QueueOutputs {
  toggleVisibility: void;
  reorder: { fromIndex: number; toIndex: number };
  remove: number;
  select: number;
}

export interface LyricsInputs {
  lyrics?: string;
  currentTime: number;
  isVisible: boolean;
}

export interface LyricsOutputs {
  toggleVisibility: void;
  seek: number;
}
