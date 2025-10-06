import React, { memo } from 'react';
import { PlayerControlsProps, RepeatMode } from '../../types/player';

// SVG Icons as React components for better performance
const PlayIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="drop-shadow-sm">
    <path d="M8 5v14l11-7z"/>
  </svg>
));

const PauseIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="drop-shadow-sm">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
  </svg>
));

const SkipNextIcon = memo(() => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
  </svg>
));

const SkipPreviousIcon = memo(() => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
  </svg>
));

const ShuffleIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
  </svg>
));

const RepeatIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
  </svg>
));

const RepeatOneIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z"/>
  </svg>
));

const LoadingSpinner = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" className="animate-spin">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="32" strokeDashoffset="32">
      <animate attributeName="strokeDasharray" dur="2s" values="0 32;16 16;0 32;0 32" repeatCount="indefinite"/>
      <animate attributeName="strokeDashoffset" dur="2s" values="0;-16;-32;-32" repeatCount="indefinite"/>
    </circle>
  </svg>
));

export const PlayerControls = memo<PlayerControlsProps>(({
  isPlaying,
  isLoading,
  shuffleMode,
  repeatMode,
  onPlayPause,
  onNext,
  onPrevious,
  onShuffle,
  onRepeat,
  compact = false,
  disabled = false
}) => {
  const getRepeatIcon = () => {
    if (repeatMode === 'one') return <RepeatOneIcon />;
    return <RepeatIcon />;
  };

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 px-2">
      {/* Shuffle Button */}
      <button
        onClick={onShuffle}
        disabled={disabled}
        className={`
          flex-shrink-0 p-2 rounded-full transition-all duration-200 ease-out
          hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
          focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
          ${shuffleMode 
            ? 'text-green-400 bg-white/5' 
            : 'text-gray-400 hover:text-white'
          }
        `}
        aria-label={shuffleMode ? 'Disable shuffle' : 'Enable shuffle'}
      >
        <ShuffleIcon />
      </button>

      {/* Previous Button */}
      <button
        onClick={onPrevious}
        disabled={disabled}
        className="
          flex-shrink-0 p-2 rounded-full text-gray-300 transition-all duration-200 ease-out
          hover:text-white hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
          focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
        "
        aria-label="Previous track"
      >
        <SkipPreviousIcon />
      </button>

      {/* Play/Pause Button */}
      <button
        onClick={onPlayPause}
        disabled={disabled || isLoading}
        className="
          flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-black
          flex items-center justify-center transition-all duration-200 ease-out
          hover:scale-105 hover:bg-gray-100 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900
          shadow-lg hover:shadow-xl
        "
        aria-label={isLoading ? 'Loading' : isPlaying ? 'Pause' : 'Play'}
      >
        {isLoading ? <LoadingSpinner /> : isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        disabled={disabled}
        className="
          flex-shrink-0 p-2 rounded-full text-gray-300 transition-all duration-200 ease-out
          hover:text-white hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
          focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
        "
        aria-label="Next track"
      >
        <SkipNextIcon />
      </button>

      {/* Repeat Button */}
      <button
        onClick={onRepeat}
        disabled={disabled}
        className={`
          flex-shrink-0 p-2 rounded-full transition-all duration-200 ease-out
          hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
          focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
          ${repeatMode !== 'none' 
            ? 'text-green-400 bg-white/5' 
            : 'text-gray-400 hover:text-white'
          }
        `}
        aria-label={`Repeat: ${repeatMode}`}
      >
        {getRepeatIcon()}
      </button>
    </div>
  );
});

PlayerControls.displayName = 'PlayerControls';
