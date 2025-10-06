import React, { memo, useCallback, useRef, useState, useEffect } from 'react';
import { ProgressBarProps } from '../../types/player';

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const ProgressBar = memo<ProgressBarProps>(({ 
  currentTime, 
  duration, 
  bufferedTime, 
  onSeek, 
  disabled = false 
}) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragTime, setDragTime] = useState(0);

  const currentProgress = ((isDragging ? dragTime : currentTime) / duration) * 100;
  const bufferedProgress = (bufferedTime / duration) * 100;

  const getTimeFromPosition = useCallback((clientX: number): number => {
    if (!progressRef.current) return 0;
    
    const rect = progressRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return percent * duration;
  }, [duration]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (disabled || !duration) return;
    
    setIsDragging(true);
    const time = getTimeFromPosition(e.clientX);
    setDragTime(time);
  }, [disabled, duration, getTimeFromPosition]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    
    const time = getTimeFromPosition(e.clientX);
    setDragTime(time);
  }, [isDragging, getTimeFromPosition]);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    
    const time = getTimeFromPosition(e.clientX);
    onSeek(time);
    setIsDragging(false);
    setDragTime(0);
  }, [isDragging, getTimeFromPosition, onSeek]);

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (disabled || !duration || isDragging) return;
    
    const time = getTimeFromPosition(e.clientX);
    onSeek(time);
  }, [disabled, duration, isDragging, getTimeFromPosition, onSeek]);

  // Handle mouse events globally when dragging
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
    return undefined;
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (disabled || !duration) return;
    
    let newTime = currentTime;
    switch (e.key) {
      case 'ArrowLeft':
        newTime = Math.max(0, currentTime - 10);
        break;
      case 'ArrowRight':
        newTime = Math.min(duration, currentTime + 10);
        break;
      case 'Home':
        newTime = 0;
        break;
      case 'End':
        newTime = duration;
        break;
      default:
        return;
    }
    
    e.preventDefault();
    onSeek(newTime);
  }, [disabled, duration, currentTime, onSeek]);

  return (
    <div className="flex items-center gap-3 sm:gap-4 w-full group">
      {/* Current Time */}
      <span className="text-xs sm:text-sm text-gray-400 font-medium font-mono tabular-nums min-w-[40px] text-right">
        {formatTime(isDragging ? dragTime : currentTime)}
      </span>

      {/* Progress Track */}
      <div 
        ref={progressRef}
        className={`
          relative flex-1 h-1 sm:h-1.5 bg-gray-600/50 rounded-full overflow-hidden cursor-pointer
          transition-all duration-200 ease-out
          ${!disabled && duration > 0 ? 'hover:h-2 sm:hover:h-2.5' : ''}
          ${isDragging ? 'h-2 sm:h-2.5' : ''}
        `}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : 0}
        role="slider"
        aria-label="Seek slider"
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={isDragging ? dragTime : currentTime}
        aria-valuetext={`${formatTime(isDragging ? dragTime : currentTime)} of ${formatTime(duration)}`}
      >
        {/* Buffered Progress */}
        <div 
          className="absolute inset-y-0 left-0 bg-gray-500/40 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${Math.min(100, bufferedProgress)}%` }}
        />
        
        {/* Current Progress */}
        <div 
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-400 to-green-300 rounded-full transition-all duration-150 ease-out"
          style={{ width: `${Math.min(100, currentProgress)}%` }}
        />
        
        {/* Progress Thumb */}
        {duration > 0 && (
          <div 
            className={`
              absolute top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full shadow-lg
              transition-all duration-200 ease-out transform-gpu
              ${isDragging || (!disabled && duration > 0) ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}
              group-hover:opacity-100 group-hover:scale-100
            `}
            style={{ 
              left: `calc(${Math.min(100, currentProgress)}% - 6px)`,
              transform: `translateY(-50%) ${isDragging ? 'scale(1.2)' : 'scale(1)'}`
            }}
          />
        )}
      </div>

      {/* Duration */}
      <span className="text-xs sm:text-sm text-gray-400 font-medium font-mono tabular-nums min-w-[40px]">
        {formatTime(duration)}
      </span>
    </div>
  );
});

ProgressBar.displayName = 'ProgressBar';
