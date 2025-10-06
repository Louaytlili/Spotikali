import React, { memo, useCallback, useMemo } from 'react';
import { QueueProps, Track } from '../../types/player';

// Icons
const QueueListIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
  </svg>
));

const XIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
));

const DragHandleIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 9h6v6h-6zM9 3h6v6h-6z"/>
  </svg>
));

const PlayIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z"/>
  </svg>
));

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const QueueItem = memo<{
  track: Track;
  index: number;
  isActive: boolean;
  onSelect: () => void;
  onRemove: () => void;
  isDragDisabled?: boolean;
}>(({ track, index, isActive, onSelect, onRemove, isDragDisabled = false }) => {
  return (
    <div 
      className={`
        group flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ease-out
        hover:bg-white/5 cursor-pointer
        ${isActive ? 'bg-green-500/10 border border-green-500/20' : ''}
      `}
      onClick={onSelect}
    >
      {/* Drag Handle */}
      {!isDragDisabled && (
        <button
          className="flex-shrink-0 p-1 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-grab active:cursor-grabbing"
          aria-label="Drag to reorder"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <DragHandleIcon />
        </button>
      )}

      {/* Track Index / Play Icon */}
      <div className="flex-shrink-0 w-6 text-center">
        {isActive ? (
          <PlayIcon />
        ) : (
          <span className="text-sm text-gray-400 font-mono">
            {(index + 1).toString().padStart(2, '0')}
          </span>
        )}
      </div>

      {/* Album Art */}
      <img
        src={track.albumArt}
        alt={`${track.album} cover`}
        className="w-10 h-10 rounded object-cover"
        loading="lazy"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = '/assets/default-album.png';
        }}
      />

      {/* Track Info */}
      <div className="flex-1 min-w-0">
        <div className={`text-sm font-medium truncate ${isActive ? 'text-green-400' : 'text-white'}`}>
          {track.title}
        </div>
        <div className="text-xs text-gray-400 truncate">
          {track.artist}
        </div>
      </div>

      {/* Duration */}
      <div className="flex-shrink-0 text-xs text-gray-400 font-mono">
        {formatDuration(track.duration)}
      </div>

      {/* Remove Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="
          flex-shrink-0 p-1 text-gray-500 opacity-0 group-hover:opacity-100 transition-all duration-200 ease-out
          hover:text-red-400 hover:bg-red-500/10 rounded
        "
        aria-label="Remove from queue"
      >
        <XIcon />
      </button>
    </div>
  );
});

export const Queue = memo<QueueProps>(({ 
  queue, 
  currentIndex, 
  onSelect,
  onTrackSelect = onSelect, // Use onSelect as fallback
  onRemove,
  onRemoveTrack = onRemove, // Use onRemove as fallback
  onReorder,
  onReorderQueue = onReorder, // Use onReorder as fallback
  isVisible, 
  onToggleVisibility 
}) => {
  const totalDuration = useMemo(() => {
    return queue.reduce((total, track) => total + track.duration, 0);
  }, [queue]);

  const remainingDuration = useMemo(() => {
    return queue.slice(currentIndex).reduce((total, track) => total + track.duration, 0);
  }, [queue, currentIndex]);

  const handleTrackSelect = useCallback((index: number) => {
    onTrackSelect(index);
  }, [onTrackSelect]);

  const handleRemoveTrack = useCallback((index: number) => {
    onRemoveTrack(index);
  }, [onRemoveTrack]);

  if (!isVisible) {
    return (
      <button
        onClick={onToggleVisibility}
        className="
          fixed bottom-24 right-4 z-50 p-3 bg-gray-800/90 backdrop-blur-sm rounded-full
          text-gray-300 hover:text-white hover:bg-gray-700/90 transition-all duration-200 ease-out
          shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-green-500/50
        "
        aria-label="Show queue"
      >
        <QueueListIcon />
      </button>
    );
  }

  return (
    <div className="fixed bottom-24 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] max-h-[60vh] bg-gray-900/95 backdrop-blur-lg rounded-xl shadow-2xl border border-gray-700/50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
        <div>
          <h3 className="text-lg font-semibold text-white">Queue</h3>
          <p className="text-sm text-gray-400">
            {queue.length} {queue.length === 1 ? 'song' : 'songs'} • {formatDuration(totalDuration)}
          </p>
        </div>
        <button
          onClick={onToggleVisibility}
          className="
            p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg
            transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-green-500/50
          "
          aria-label="Hide queue"
        >
          <XIcon />
        </button>
      </div>

      {/* Queue Content */}
      <div className="overflow-y-auto max-h-[50vh] scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-gray-600">
        {queue.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <QueueListIcon />
            <p className="mt-2">Your queue is empty</p>
          </div>
        ) : (
          <div className="p-2">
            {/* Current Track */}
            {currentIndex < queue.length && (
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-300 mb-2 px-2">Now Playing</h4>
                <QueueItem
                  track={queue[currentIndex]}
                  index={currentIndex}
                  isActive={true}
                  onSelect={() => handleTrackSelect(currentIndex)}
                  onRemove={() => handleRemoveTrack(currentIndex)}
                  isDragDisabled={true}
                />
              </div>
            )}

            {/* Next Up */}
            {currentIndex + 1 < queue.length && (
              <div>
                <h4 className="text-sm font-medium text-gray-300 mb-2 px-2">
                  Next Up • {formatDuration(remainingDuration)}
                </h4>
                <div className="space-y-1">
                  {queue.slice(currentIndex + 1).map((track, index) => (
                    <QueueItem
                      key={`${track.id}-${currentIndex + 1 + index}`}
                      track={track}
                      index={currentIndex + 1 + index}
                      isActive={false}
                      onSelect={() => handleTrackSelect(currentIndex + 1 + index)}
                      onRemove={() => handleRemoveTrack(currentIndex + 1 + index)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Previous Tracks */}
            {currentIndex > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-300 mb-2 px-2">
                  Previously Played
                </h4>
                <div className="space-y-1 opacity-60">
                  {queue.slice(0, currentIndex).map((track, index) => (
                    <QueueItem
                      key={`${track.id}-${index}`}
                      track={track}
                      index={index}
                      isActive={false}
                      onSelect={() => handleTrackSelect(index)}
                      onRemove={() => handleRemoveTrack(index)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

Queue.displayName = 'Queue';
