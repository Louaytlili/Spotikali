import React, { memo, useState, useCallback, useRef } from 'react';
import { Track, PlayerState, PlaylistState, UIState } from '../../types/player';
import { PlayerControls } from './PlayerControls';
import { ProgressBar } from './ProgressBar';
import { VolumeControl } from './VolumeControl';
import { TrackInfo } from './TrackInfo';
import { Queue } from './Queue';
import { Lyrics } from './Lyrics';

interface PlayerProps {
  // Player State
  currentTrack: Track | null;
  playerState: PlayerState;
  playlistState: PlaylistState;
  uiState: UIState;
  
  // Audio Properties
  currentTime: number;
  duration: number;
  bufferedTime: number;
  volume: number;
  
  // Event Handlers
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffle: () => void;
  onRepeat: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onMute: () => void;
  onTrackLike: (trackId: string) => void;
  onAddToPlaylist: (trackId: string) => void;
  onQueueReorder: (fromIndex: number, toIndex: number) => void;
  onQueueRemove: (index: number) => void;
  onQueueSelect: (index: number) => void;
}

// Responsive breakpoints for different layouts
const useResponsiveLayout = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  
  React.useEffect(() => {
    const checkLayout = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    
    checkLayout();
    window.addEventListener('resize', checkLayout);
    return () => window.removeEventListener('resize', checkLayout);
  }, []);
  
  return { isMobile, isTablet };
};

export const Player = memo<PlayerProps>(({
  currentTrack,
  playerState,
  playlistState,
  uiState,
  currentTime,
  duration,
  bufferedTime,
  volume,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onShuffle,
  onRepeat,
  onSeek,
  onVolumeChange,
  onMute,
  onTrackLike,
  onAddToPlaylist,
  onQueueReorder,
  onQueueRemove,
  onQueueSelect
}) => {
  const { isMobile, isTablet } = useResponsiveLayout();
  const [isQueueVisible, setIsQueueVisible] = useState(false);
  const [isLyricsVisible, setIsLyricsVisible] = useState(false);
  
  // Player controls handlers
  const handlePlayPause = useCallback(() => {
    if (playerState.isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  }, [playerState.isPlaying, onPlay, onPause]);
  
  const handleQueueToggle = useCallback(() => {
    setIsQueueVisible(prev => !prev);
  }, []);
  
  const handleLyricsToggle = useCallback(() => {
    setIsLyricsVisible(prev => !prev);
  }, []);
  
  // Mobile layout (< 768px)
  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40">
        {/* Mobile Mini Player */}
        <div className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700/50 px-4 py-3">
          <div className="flex items-center space-x-3">
            {/* Track Info - Compact */}
            {currentTrack && (
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <img
                  src={currentTrack.albumArt || '/api/placeholder/48/48'}
                  alt={currentTrack.album}
                  className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-white text-sm font-medium truncate">{currentTrack.title}</p>
                  <p className="text-gray-400 text-xs truncate">{currentTrack.artist}</p>
                </div>
              </div>
            )}
            
            {/* Mobile Controls */}
            <div className="flex items-center space-x-4 flex-shrink-0">
              <PlayerControls
                isPlaying={playerState.isPlaying}
                isLoading={playerState.isLoading}
                onPlayPause={handlePlayPause}
                onNext={onNext}
                onPrevious={onPrevious}
                onShuffle={onShuffle}
                onRepeat={onRepeat}
                shuffleMode={playlistState.shuffleMode}
                repeatMode={playlistState.repeatMode}
                compact={true}
              />
            </div>
          </div>
          
          {/* Mobile Progress Bar */}
          <div className="mt-3">
            <ProgressBar
              currentTime={currentTime}
              duration={duration}
              bufferedTime={bufferedTime}
              onSeek={onSeek}
              compact={true}
            />
          </div>
        </div>
        
        {/* Queue and Lyrics for mobile (full screen overlays) */}
        <Queue
          queue={playlistState.queue}
          currentIndex={playlistState.currentIndex}
          isVisible={isQueueVisible}
          onToggleVisibility={handleQueueToggle}
          onReorder={onQueueReorder}
          onRemove={onQueueRemove}
          onSelect={onQueueSelect}
        />
        
        <Lyrics
          lyrics={currentTrack?.lyrics}
          currentTime={currentTime}
          isVisible={isLyricsVisible}
          onToggleVisibility={handleLyricsToggle}
        />
      </div>
    );
  }
  
  // Tablet layout (768px - 1023px)
  if (isTablet) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <div className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700/50 px-6 py-4">
          {/* Tablet Progress Bar - Top */}
          <div className="mb-4">
            <ProgressBar
              currentTime={currentTime}
              duration={duration}
              bufferedTime={bufferedTime}
              onSeek={onSeek}
            />
          </div>
          
          {/* Tablet Main Content */}
          <div className="flex items-center justify-between">
            {/* Left: Track Info */}
            <div className="flex-1 max-w-xs">
              <TrackInfo
                track={currentTrack}
                isPlaying={playerState.isPlaying}
                onLike={onTrackLike}
                onAddToPlaylist={onAddToPlaylist}
                compact={true}
              />
            </div>
            
            {/* Center: Controls */}
            <div className="flex-shrink-0 mx-8">
              <PlayerControls
                isPlaying={playerState.isPlaying}
                isLoading={playerState.isLoading}
                onPlayPause={handlePlayPause}
                onNext={onNext}
                onPrevious={onPrevious}
                onShuffle={onShuffle}
                onRepeat={onRepeat}
                shuffleMode={playlistState.shuffleMode}
                repeatMode={playlistState.repeatMode}
              />
            </div>
            
            {/* Right: Volume */}
            <div className="flex-1 max-w-xs flex justify-end">
              <VolumeControl
                volume={volume}
                isMuted={playerState.isMuted}
                onChange={onVolumeChange}
                onMute={onMute}
              />
            </div>
          </div>
        </div>
        
        {/* Queue and Lyrics overlays */}
        <Queue
          queue={playlistState.queue}
          currentIndex={playlistState.currentIndex}
          isVisible={isQueueVisible}
          onToggleVisibility={handleQueueToggle}
          onReorder={onQueueReorder}
          onRemove={onQueueRemove}
          onSelect={onQueueSelect}
        />
        
        <Lyrics
          lyrics={currentTrack?.lyrics}
          currentTime={currentTime}
          isVisible={isLyricsVisible}
          onToggleVisibility={handleLyricsToggle}
        />
      </div>
    );
  }
  
  // Desktop layout (≥ 1024px)
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <div className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700/50">
        {/* Desktop Progress Bar - Full Width */}
        <div className="px-6">
          <ProgressBar
            currentTime={currentTime}
            duration={duration}
            bufferedTime={bufferedTime}
            onSeek={onSeek}
          />
        </div>
        
        {/* Desktop Main Player */}
        <div className="flex items-center justify-between px-6 py-4">
          {/* Left Section: Track Info (25%) */}
          <div className="flex-1 max-w-sm">
            <TrackInfo
              track={currentTrack}
              isPlaying={playerState.isPlaying}
              onLike={onTrackLike}
              onAddToPlaylist={onAddToPlaylist}
            />
          </div>
          
          {/* Center Section: Player Controls (50%) */}
          <div className="flex-1 flex justify-center">
            <PlayerControls
              isPlaying={playerState.isPlaying}
              isLoading={playerState.isLoading}
              onPlayPause={handlePlayPause}
              onNext={onNext}
              onPrevious={onPrevious}
              onShuffle={onShuffle}
              onRepeat={onRepeat}
              shuffleMode={playlistState.shuffleMode}
              repeatMode={playlistState.repeatMode}
            />
          </div>
          
          {/* Right Section: Volume + Additional Controls (25%) */}
          <div className="flex-1 flex items-center justify-end space-x-4 max-w-sm">
            <VolumeControl
              volume={volume}
              isMuted={playerState.isMuted}
              onChange={onVolumeChange}
              onMute={onMute}
            />
            
            {/* Queue Toggle Button */}
            <button
              onClick={handleQueueToggle}
              className={`
                p-2 rounded-lg transition-all duration-200 ease-out
                ${isQueueVisible 
                  ? 'text-green-400 bg-white/10' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }
                focus:outline-none focus:ring-2 focus:ring-green-500/50
              `}
              aria-label="Toggle queue"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Desktop Side Panel: Queue */}
      <Queue
        queue={playlistState.queue}
        currentIndex={playlistState.currentIndex}
        isVisible={isQueueVisible}
        onToggleVisibility={handleQueueToggle}
        onReorder={onQueueReorder}
        onRemove={onQueueRemove}
        onSelect={onQueueSelect}
      />
      
      {/* Lyrics Overlay */}
      <Lyrics
        lyrics={currentTrack?.lyrics}
        currentTime={currentTime}
        isVisible={isLyricsVisible}
        onToggleVisibility={handleLyricsToggle}
      />
    </div>
  );
});

Player.displayName = 'Player';
