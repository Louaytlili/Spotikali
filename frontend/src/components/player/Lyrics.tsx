import React, { memo, useCallback, useMemo, useRef, useEffect } from 'react';
import { LyricsProps } from '../../types/player';

// Icons
const LyricsIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
  </svg>
));

const XIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
));

const MusicIcon = memo(() => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M9 18V5l12-2v13"/>
    <circle cx="6" cy="18" r="3"/>
    <circle cx="18" cy="16" r="3"/>
  </svg>
));

interface LyricLine {
  time: number;
  text: string;
}

const parseLyrics = (lyrics: string): LyricLine[] => {
  if (!lyrics) return [];
  
  // Simple LRC format parser: [mm:ss.xx]text
  const lines = lyrics.split('\n');
  const parsedLines: LyricLine[] = [];
  
  for (const line of lines) {
    const match = line.match(/\[(\d{2}):(\d{2})\.?(\d{2})?\](.*)/);
    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const centiseconds = parseInt(match[3] || '0', 10);
      const time = minutes * 60 + seconds + centiseconds / 100;
      const text = match[4].trim();
      
      if (text) {
        parsedLines.push({ time, text });
      }
    } else if (line.trim()) {
      // Plain text without timestamps
      parsedLines.push({ time: 0, text: line.trim() });
    }
  }
  
  return parsedLines.sort((a, b) => a.time - b.time);
};

const LyricsDisplay = memo<{ lyrics: LyricLine[]; currentTime: number }>(({ lyrics, currentTime }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const currentLineIndex = useMemo(() => {
    if (lyrics.length === 0) return -1;
    
    for (let i = lyrics.length - 1; i >= 0; i--) {
      if (currentTime >= lyrics[i].time) {
        return i;
      }
    }
    return -1;
  }, [lyrics, currentTime]);

  // Auto-scroll to current line
  useEffect(() => {
    if (containerRef.current && currentLineIndex >= 0) {
      const currentElement = containerRef.current.children[currentLineIndex] as HTMLElement;
      if (currentElement) {
        currentElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest'
        });
      }
    }
  }, [currentLineIndex]);

  if (lyrics.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center">
        <MusicIcon />
        <p className="mt-4 text-lg font-medium">No lyrics available</p>
        <p className="mt-2 text-sm">Lyrics will appear here when available</p>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-y-auto scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-gray-600 px-4 py-8"
    >
      <div className="space-y-4 max-w-2xl mx-auto">
        {lyrics.map((line, index) => {
          const isActive = index === currentLineIndex;
          const isPast = index < currentLineIndex;
          const isFuture = index > currentLineIndex;
          
          return (
            <div
              key={index}
              className={`
                text-lg leading-relaxed transition-all duration-500 ease-out cursor-pointer
                ${isActive 
                  ? 'text-white font-semibold scale-105 transform' 
                  : isPast 
                    ? 'text-gray-400 hover:text-gray-300' 
                    : 'text-gray-500 hover:text-gray-400'
                }
                ${isFuture ? 'opacity-60' : 'opacity-100'}
              `}
              onClick={() => {
                // TODO: Implement seek to line functionality
                console.log('Seek to:', line.time);
              }}
            >
              {line.text}
            </div>
          );
        })}
      </div>
    </div>
  );
});

export const Lyrics = memo<LyricsProps>(({ 
  lyrics, 
  currentTime, 
  isVisible, 
  onToggleVisibility 
}) => {
  const parsedLyrics = useMemo(() => parseLyrics(lyrics || ''), [lyrics]);
  
  const handleToggle = useCallback(() => {
    onToggleVisibility();
  }, [onToggleVisibility]);

  if (!isVisible) {
    return (
      <button
        onClick={handleToggle}
        className="
          fixed bottom-24 right-20 z-50 p-3 bg-gray-800/90 backdrop-blur-sm rounded-full
          text-gray-300 hover:text-white hover:bg-gray-700/90 transition-all duration-200 ease-out
          shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-green-500/50
          sm:right-4 sm:bottom-40
        "
        aria-label="Show lyrics"
      >
        <LyricsIcon />
      </button>
    );
  }

  return (
    <div className="fixed inset-4 z-50 bg-gray-900/95 backdrop-blur-lg rounded-xl shadow-2xl border border-gray-700/50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50 flex-shrink-0">
        <div>
          <h3 className="text-lg font-semibold text-white">Lyrics</h3>
          <p className="text-sm text-gray-400">
            {parsedLyrics.length > 0 ? `${parsedLyrics.length} lines` : 'No lyrics available'}
          </p>
        </div>
        <button
          onClick={handleToggle}
          className="
            p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg
            transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-green-500/50
          "
          aria-label="Hide lyrics"
        >
          <XIcon />
        </button>
      </div>

      {/* Lyrics Content */}
      <div className="flex-1 min-h-0">
        <LyricsDisplay lyrics={parsedLyrics} currentTime={currentTime} />
      </div>

      {/* Footer with controls */}
      <div className="p-4 border-t border-gray-700/50 flex-shrink-0">
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>Click any line to jump to that time</span>
          <span>{Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
});

Lyrics.displayName = 'Lyrics';
