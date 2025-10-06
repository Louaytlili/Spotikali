export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  duration: number; // in seconds
  url?: string;
  audioUrl?: string; // For React components
  year?: number; // Release year
  genre?: string; // Music genre
  isLiked?: boolean;
  lyrics?: string;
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
  hasError?: boolean; // For error state handling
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

export type RepeatMode = 'off' | 'track' | 'playlist';
export type VolumeIconType = 'muted' | 'low' | 'medium' | 'high';

export interface PlayerControlsProps {
  isPlaying: boolean;
  isLoading: boolean;
  shuffleMode: boolean;
  repeatMode: 'none' | 'one' | 'all';
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffle: () => void;
  onRepeat: () => void;
  compact?: boolean;
  disabled?: boolean;
}

export interface ProgressBarProps {
  currentTime: number;
  duration: number;
  bufferedTime: number;
  onSeek: (time: number) => void;
  compact?: boolean;
  disabled?: boolean;
}

export interface VolumeControlProps {
  volume: number;
  isMuted: boolean;
  onChange: (volume: number) => void;
  onMute: () => void;
  disabled?: boolean;
}

export interface TrackInfoProps {
  track: Track | null;
  isPlaying: boolean;
  onLike: (trackId: string) => void;
  onToggleLike?: (trackId: string) => void; // Alternative name for compatibility
  onAddToPlaylist: (trackId: string) => void;
  compact?: boolean;
  className?: string;
}

export interface QueueProps {
  queue: Track[];
  currentIndex: number;
  isVisible: boolean;
  onToggleVisibility: () => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onReorderQueue?: (fromIndex: number, toIndex: number) => void; // Alternative name
  onRemove: (index: number) => void;
  onRemoveTrack?: (index: number) => void; // Alternative name
  onSelect: (index: number) => void;
  onTrackSelect?: (index: number) => void; // Alternative name
}

export interface LyricsProps {
  lyrics: string | undefined;
  currentTime: number;
  isVisible: boolean;
  onToggleVisibility: () => void;
}

export interface KeyboardShortcuts {
  'Space': () => void;
  'ArrowLeft': () => void;
  'ArrowRight': () => void;
  'ArrowUp': () => void;
  'ArrowDown': () => void;
  'KeyL': () => void;
  'KeyQ': () => void;
  'KeyS': () => void;
  'KeyR': () => void;
}
