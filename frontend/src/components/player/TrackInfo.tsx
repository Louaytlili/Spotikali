import React, { memo, useCallback, useRef, useEffect, useState } from 'react';
import { TrackInfoProps } from '../../types/player';

// Icons
const HeartIcon = memo(() => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
));

const HeartOutlineIcon = memo(() => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
));

const PlusIcon = memo(() => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 5v14m-7-7h14"/>
  </svg>
));

const ScrollingText = memo<{ text: string; className?: string }>(({ text, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [shouldScroll, setShouldScroll] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      if (containerRef.current && textRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const textWidth = textRef.current.scrollWidth;
        setShouldScroll(textWidth > containerWidth);
      }
    };

    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    
    return () => window.removeEventListener('resize', checkOverflow);
  }, [text]);

  const handleMouseEnter = useCallback(() => {
    if (shouldScroll) {
      setIsScrolling(true);
    }
  }, [shouldScroll]);

  const handleMouseLeave = useCallback(() => {
    setIsScrolling(false);
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span 
        ref={textRef}
        className={`
          inline-block whitespace-nowrap transition-transform duration-[3000ms] ease-linear
          ${isScrolling && shouldScroll ? 'animate-scroll' : ''}
        `}
        style={{
          transform: isScrolling && shouldScroll 
            ? `translateX(calc(-${textRef.current?.scrollWidth || 0}px + 100%))` 
            : 'translateX(0)'
        }}
      >
        {text}
      </span>
    </div>
  );
});

export const TrackInfo = memo<TrackInfoProps>(({ 
  track, 
  isPlaying, 
  onLike, 
  onToggleLike = onLike, // Use onLike as fallback
  onAddToPlaylist,
  className = '' 
}) => {
  if (!track) {
    return (
      <div className={`flex items-center gap-3 min-w-0 ${className}`}>
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-700 rounded-lg animate-pulse" />
        <div className="flex-1 min-w-0">
          <div className="h-4 bg-gray-700 rounded mb-2 animate-pulse" />
          <div className="h-3 bg-gray-700 rounded w-2/3 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 min-w-0 group ${className}`}>
      {/* Album Art */}
      <div className="relative flex-shrink-0">
        <img
          src={track.albumArt}
          alt={`${track.album} cover`}
          className={`
            w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover shadow-lg
            transition-all duration-300 ease-out
            ${isPlaying ? 'animate-pulse' : ''}
          `}
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/assets/default-album.png';
          }}
        />
        
        {/* Playing Indicator */}
        {isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg">
            <div className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-green-400 rounded-full animate-bounce"
                  style={{
                    height: '12px',
                    animationDelay: `${i * 0.15}s`,
                    animationDuration: '1s'
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Track Details */}
      <div className="flex-1 min-w-0">
        <ScrollingText 
          text={track.title}
          className="text-sm sm:text-base font-semibold text-white mb-1 cursor-pointer hover:text-green-400 transition-colors duration-200"
        />
        <ScrollingText 
          text={track.artist}
          className="text-xs sm:text-sm text-gray-400 cursor-pointer hover:text-gray-200 transition-colors duration-200"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {/* Like Button */}
        <button
          onClick={() => onToggleLike?.(track.id)}
          className={`
            p-2 rounded-full transition-all duration-200 ease-out
            hover:bg-white/10 active:scale-95
            focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
            ${track.isLiked 
              ? 'text-green-400 hover:text-green-300' 
              : 'text-gray-400 hover:text-white'
            }
          `}
          aria-label={track.isLiked ? 'Unlike' : 'Like'}
        >
          {track.isLiked ? <HeartIcon /> : <HeartOutlineIcon />}
        </button>

        {/* Add to Playlist Button */}
        <button
          onClick={() => onAddToPlaylist(track.id)}
          className="
            p-2 rounded-full text-gray-400 transition-all duration-200 ease-out
            hover:text-white hover:bg-white/10 active:scale-95
            focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
          "
          aria-label="Add to playlist"
        >
          <PlusIcon />
        </button>
      </div>
    </div>
  );
});

TrackInfo.displayName = 'TrackInfo';
