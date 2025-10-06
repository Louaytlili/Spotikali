import React, { memo, useCallback, useRef, useState, useEffect } from 'react';
import { VolumeControlProps, VolumeIconType } from '../../types/player';

// Volume Icons
const VolumeOffIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
  </svg>
));

const VolumeLowIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 9v6h4l5 5V4l-5 5H7z"/>
  </svg>
));

const VolumeMediumIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
  </svg>
));

const VolumeHighIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
  </svg>
));

const getVolumeIcon = (volume: number, isMuted: boolean): VolumeIconType => {
  if (isMuted || volume === 0) return 'muted';
  if (volume < 0.33) return 'low';
  if (volume < 0.66) return 'medium';
  return 'high';
};

const VolumeIcon = memo<{ type: VolumeIconType }>(({ type }) => {
  switch (type) {
    case 'muted': return <VolumeOffIcon />;
    case 'low': return <VolumeLowIcon />;
    case 'medium': return <VolumeMediumIcon />;
    case 'high': return <VolumeHighIcon />;
    default: return <VolumeMediumIcon />;
  }
});

export const VolumeControl = memo<VolumeControlProps>(({ 
  volume, 
  isMuted, 
  onChange, 
  onMute,
  disabled = false
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const hideTimeoutRef = useRef<number>();

  const displayVolume = isMuted ? 0 : volume;
  const iconType = getVolumeIcon(volume, isMuted);

  const getVolumeFromPosition = useCallback((clientX: number): number => {
    if (!sliderRef.current) return volume;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return percent;
  }, [volume]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    const newVolume = getVolumeFromPosition(e.clientX);
    onChange(newVolume);
  }, [getVolumeFromPosition, onChange]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    
    const newVolume = getVolumeFromPosition(e.clientX);
    onChange(newVolume);
  }, [isDragging, getVolumeFromPosition, onChange]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (isDragging) return;
    
    const newVolume = getVolumeFromPosition(e.clientX);
    onChange(newVolume);
  }, [isDragging, getVolumeFromPosition, onChange]);

  const showVolumeSlider = useCallback(() => {
    setIsVisible(true);
    if (hideTimeoutRef.current) {
      window.clearTimeout(hideTimeoutRef.current);
    }
  }, []);

  const hideVolumeSlider = useCallback(() => {
    if (!isDragging) {
      hideTimeoutRef.current = window.setTimeout(() => {
        setIsVisible(false);
      }, 2000);
    }
  }, [isDragging]);

  // Handle global mouse events when dragging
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

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        window.clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  // Keyboard controls
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    let newVolume = volume;
    switch (e.key) {
      case 'ArrowUp':
      case 'ArrowRight':
        newVolume = Math.min(1, volume + 0.1);
        break;
      case 'ArrowDown':
      case 'ArrowLeft':
        newVolume = Math.max(0, volume - 0.1);
        break;
      case ' ':
        e.preventDefault();
        onMute();
        return;
      default:
        return;
    }
    
    e.preventDefault();
    onChange(newVolume);
  }, [volume, onChange, onMute]);

  return (
    <div 
      className="relative flex items-center group"
      onMouseEnter={showVolumeSlider}
      onMouseLeave={hideVolumeSlider}
    >
      {/* Volume Icon Button */}
      <button
        onClick={onMute}
        onKeyDown={handleKeyDown}
        className="
          flex-shrink-0 p-2 rounded-full text-gray-300 transition-all duration-200 ease-out
          hover:text-white hover:bg-white/10 active:scale-95
          focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
        "
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        <VolumeIcon type={iconType} />
      </button>

      {/* Volume Slider */}
      <div 
        className={`
          absolute left-full ml-2 transition-all duration-300 ease-out transform-gpu
          ${isVisible || isDragging 
            ? 'opacity-100 translate-x-0 pointer-events-auto' 
            : 'opacity-0 -translate-x-2 pointer-events-none'
          }
        `}
      >
        <div className="flex items-center gap-3 bg-gray-800/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
          <div 
            ref={sliderRef}
            className="relative w-20 sm:w-24 h-1 bg-gray-600/50 rounded-full cursor-pointer group/slider"
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            role="slider"
            tabIndex={0}
            aria-label="Volume slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(displayVolume * 100)}
          >
            {/* Volume Progress */}
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-400 to-green-300 rounded-full transition-all duration-150 ease-out"
              style={{ width: `${displayVolume * 100}%` }}
            />
            
            {/* Volume Thumb */}
            <div 
              className={`
                absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg
                transition-all duration-200 ease-out transform-gpu
                ${isDragging ? 'scale-125' : 'scale-100 group-hover/slider:scale-110'}
              `}
              style={{ left: `calc(${displayVolume * 100}% - 6px)` }}
            />
          </div>
          
          {/* Volume Percentage */}
          <span className="text-xs text-gray-300 font-medium font-mono tabular-nums min-w-[28px] text-right">
            {Math.round(displayVolume * 100)}
          </span>
        </div>
      </div>
    </div>
  );
});

VolumeControl.displayName = 'VolumeControl';
