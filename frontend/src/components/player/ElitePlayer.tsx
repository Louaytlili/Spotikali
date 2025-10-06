import React, { useState, useRef, useEffect, useCallback } from 'react';
import './ElitePlayer.css';

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  albumArt?: string;
  isExplicit?: boolean;
  uri?: string;
  lyrics?: string[];
}

interface Device {
  id: string;
  name: string;
  type: 'Computer' | 'Smartphone' | 'Speaker' | 'TV';
  isActive: boolean;
  volumePercent: number;
}

interface QueueItem extends Track {
  queuePosition: number;
  isCurrentlyPlaying: boolean;
}

interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  isMuted: boolean;
  shuffle: boolean;
  repeat: 'off' | 'track' | 'playlist';
  queue: QueueItem[];
  currentTrack: Track | null;
  devices: Device[];
  activeDevice: Device | null;
  showLyrics: boolean;
  showQueue: boolean;
  showDevices: boolean;
}

interface ElitePlayerProps {
  initialTrack?: Track;
  onTrackChange?: (track: Track) => void;
  onPlayStateChange?: (isPlaying: boolean) => void;
  className?: string;
}

// 🎨 Elite Icons Component
const EliteIcon: React.FC<{ 
  name: string; 
  size?: number; 
  className?: string;
  onClick?: () => void;
}> = ({ name, size = 20, className = '', onClick }) => {
  const icons: Record<string, string> = {
    play: 'M8 5v14l11-7z',
    pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
    skip_previous: 'M6 6h2v12H6zm3.5 6l8.5 6V6z',
    skip_next: 'M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z',
    volume_up: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
    volume_off: 'M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z',
    shuffle: 'M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z',
    repeat: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
    repeat_one: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z',
    queue_music: 'M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z',
    devices: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
    lyrics: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z',
    close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    favorite: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z'
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="currentColor"
      className={`inline-block ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <path d={icons[name] || icons['play']} />
    </svg>
  );
};

// 🎵 Track Info Component
const TrackInfo: React.FC<{ 
  track: Track | null; 
  isPlaying: boolean;
  onToggleLyrics: () => void;
  onToggleFavorite: () => void;
  showLyrics: boolean;
}> = ({ track, isPlaying, onToggleLyrics, onToggleFavorite, showLyrics }) => {
  if (!track) return <div className="flex-1 min-w-0" />;

  return (
    <div className="flex items-center space-x-3 flex-1 min-w-0">
      <div className="relative">
        <img
          src={track.albumArt || '/api/placeholder/56/56'}
          alt={track.album}
          className={`w-14 h-14 rounded-md object-cover ${isPlaying ? 'album-art playing' : 'album-art'}`}
        />
        {isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="sound-bars flex space-x-1">
              <div className="bar w-1 bg-white rounded-full" style={{ height: '8px' }} />
              <div className="bar w-1 bg-white rounded-full" style={{ height: '12px' }} />
              <div className="bar w-1 bg-white rounded-full" style={{ height: '6px' }} />
              <div className="bar w-1 bg-white rounded-full" style={{ height: '10px' }} />
            </div>
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="track-info overflow-hidden">
          <h3 className="text-white font-medium text-sm leading-tight truncate">
            <span className="marquee inline-block whitespace-nowrap">
              {track.title}
              {track.isExplicit && (
                <span className="ml-2 px-1 py-0.5 bg-gray-500 text-xs rounded text-black font-bold">E</span>
              )}
            </span>
          </h3>
          <p className="text-gray-400 text-xs leading-tight truncate mt-1">
            <span className="marquee inline-block whitespace-nowrap">
              {track.artist}
            </span>
          </p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={onToggleFavorite}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
          title="Add to Liked Songs"
        >
          <EliteIcon name="favorite" size={16} className="text-gray-400 hover:text-green-500" />
        </button>
        
        <button
          onClick={onToggleLyrics}
          className={`p-2 rounded-full hover:bg-white/10 transition-colors ${showLyrics ? 'text-green-500' : 'text-gray-400'}`}
          title="Show Lyrics"
        >
          <EliteIcon name="lyrics" size={16} />
        </button>
      </div>
    </div>
  );
};

// 🎮 Player Controls Component
const PlayerControls: React.FC<{
  isPlaying: boolean;
  shuffle: boolean;
  repeat: 'off' | 'track' | 'playlist';
  currentTime: number;
  duration: number;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onShuffle: () => void;
  onRepeat: () => void;
  onSeek: (time: number) => void;
}> = ({ 
  isPlaying, 
  shuffle, 
  repeat, 
  currentTime, 
  duration, 
  onPlayPause, 
  onPrevious, 
  onNext, 
  onShuffle, 
  onRepeat, 
  onSeek 
}) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent) => {
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    onSeek(percentage * duration);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex flex-col items-center space-y-2 flex-1 max-w-md mx-4">
      {/* Control Buttons */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onShuffle}
          className={`p-2 rounded-full hover:bg-white/10 transition-colors ${shuffle ? 'text-green-500' : 'text-gray-400'}`}
          title="Shuffle"
        >
          <EliteIcon name="shuffle" size={16} />
        </button>
        
        <button
          onClick={onPrevious}
          className="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
          title="Previous"
        >
          <EliteIcon name="skip_previous" size={20} />
        </button>
        
        <button
          onClick={onPlayPause}
          className="bg-white text-black rounded-full p-2 hover:scale-105 transition-transform elite-hover"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          <EliteIcon name={isPlaying ? 'pause' : 'play'} size={16} />
        </button>
        
        <button
          onClick={onNext}
          className="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
          title="Next"
        >
          <EliteIcon name="skip_next" size={20} />
        </button>
        
        <button
          onClick={onRepeat}
          className={`p-2 rounded-full hover:bg-white/10 transition-colors ${
            repeat !== 'off' ? 'text-green-500' : 'text-gray-400'
          }`}
          title={`Repeat ${repeat}`}
        >
          <EliteIcon name={repeat === 'track' ? 'repeat_one' : 'repeat'} size={16} />
        </button>
      </div>
      
      {/* Progress Bar */}
      <div className="flex items-center space-x-2 w-full text-xs text-gray-400">
        <span className="w-10 text-right">{formatTime(currentTime)}</span>
        <div 
          ref={progressRef}
          className="flex-1 h-1 bg-gray-600 rounded-full cursor-pointer progress-bar group"
          onClick={handleProgressClick}
        >
          <div 
            className="h-full bg-white rounded-full relative group-hover:bg-green-500 transition-colors"
            style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
          >
            <div className="absolute right-0 top-1/2 w-3 h-3 bg-white rounded-full transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
        <span className="w-10">{formatTime(duration)}</span>
      </div>
    </div>
  );
};

// 🔊 Volume Control Component
const VolumeControl: React.FC<{
  volume: number;
  isMuted: boolean;
  onVolumeChange: (volume: number) => void;
  onMute: () => void;
  onToggleQueue: () => void;
  onToggleDevices: () => void;
  showQueue: boolean;
  showDevices: boolean;
}> = ({ volume, isMuted, onVolumeChange, onMute, onToggleQueue, onToggleDevices, showQueue, showDevices }) => {
  const volumeRef = useRef<HTMLDivElement>(null);

  const handleVolumeClick = (e: React.MouseEvent) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
    onVolumeChange(percentage);
  };

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return 'volume_off';
    return 'volume_up';
  };

  return (
    <div className="flex items-center space-x-3 flex-1 justify-end">
      <button
        onClick={onToggleQueue}
        className={`p-2 rounded-full hover:bg-white/10 transition-colors ${showQueue ? 'text-green-500' : 'text-gray-400'}`}
        title="Queue"
      >
        <EliteIcon name="queue_music" size={16} />
      </button>
      
      <button
        onClick={onToggleDevices}
        className={`p-2 rounded-full hover:bg-white/10 transition-colors ${showDevices ? 'text-green-500' : 'text-gray-400'}`}
        title="Connect to a device"
      >
        <EliteIcon name="devices" size={16} />
      </button>
      
      <div className="flex items-center space-x-2 group">
        <button
          onClick={onMute}
          className="p-1 rounded-full hover:bg-white/10 transition-colors text-gray-400"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          <EliteIcon name={getVolumeIcon()} size={16} />
        </button>
        
        <div 
          ref={volumeRef}
          className="w-24 h-1 bg-gray-600 rounded-full cursor-pointer volume-slider group"
          onClick={handleVolumeClick}
          style={{ '--volume-percentage': `${isMuted ? 0 : volume}%` } as React.CSSProperties}
        >
          <div 
            className="h-full bg-white rounded-full group-hover:bg-green-500 transition-colors"
            style={{ width: `${isMuted ? 0 : Math.max(0, Math.min(100, volume))}%` }}
          />
        </div>
        
        <span className="text-xs text-gray-400 w-8 text-right">
          {Math.round(isMuted ? 0 : volume)}
        </span>
      </div>
    </div>
  );
};

// 🎤 Lyrics Panel Component
const LyricsPanel: React.FC<{
  track: Track | null;
  currentTime: number;
  isVisible: boolean;
  onClose: () => void;
}> = ({ track, currentTime, isVisible, onClose }) => {
  if (!isVisible || !track?.lyrics) return null;

  const mockLyrics = [
    { time: 0, text: "🎵 Welcome to the elite music experience" },
    { time: 15, text: "Every beat perfectly synchronized" },
    { time: 30, text: "Crystal clear audio quality" },
    { time: 45, text: "Lyrics that sync with your soul" },
    { time: 60, text: "This is more than just music" },
    { time: 75, text: "It's an emotional journey" },
    { time: 90, text: "Through sound and story" },
  ];

  return (
    <div className="absolute bottom-full left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10 max-h-96 overflow-hidden animate-slide-up">
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h3 className="text-white font-semibold">Lyrics</h3>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-white/10 transition-colors text-gray-400"
        >
          <EliteIcon name="close" size={20} />
        </button>
      </div>
      
      <div className="p-4 custom-scrollbar overflow-y-auto max-h-80">
        <div className="space-y-3">
          {mockLyrics.map((line, index) => (
            <p
              key={index}
              className={`text-lg leading-relaxed transition-all duration-300 ${
                currentTime >= line.time ? 'text-white font-medium' : 'text-gray-500'
              }`}
            >
              {line.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

// 📋 Queue Panel Component
const QueuePanel: React.FC<{
  queue: QueueItem[];
  isVisible: boolean;
  onClose: () => void;
  onTrackSelect: (track: Track) => void;
  onRemoveFromQueue: (trackId: string) => void;
}> = ({ queue, isVisible, onClose, onTrackSelect, onRemoveFromQueue }) => {
  if (!isVisible) return null;

  return (
    <div className="absolute bottom-full right-0 w-80 bg-black/95 backdrop-blur-xl border border-white/10 rounded-t-lg max-h-96 overflow-hidden animate-slide-up">
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h3 className="text-white font-semibold">Queue</h3>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-white/10 transition-colors text-gray-400"
        >
          <EliteIcon name="close" size={20} />
        </button>
      </div>
      
      <div className="custom-scrollbar overflow-y-auto max-h-80">
        {queue.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <EliteIcon name="queue_music" size={48} className="mx-auto mb-4 opacity-50" />
            <p>Your queue is empty</p>
            <p className="text-sm mt-1">Add songs to see them here</p>
          </div>
        ) : (
          <div className="space-y-1">
            {queue.map((item, index) => (
              <div
                key={item.id}
                className={`flex items-center space-x-3 p-3 hover:bg-white/5 cursor-pointer transition-colors group ${
                  item.isCurrentlyPlaying ? 'bg-green-500/10' : ''
                }`}
                onClick={() => onTrackSelect(item)}
              >
                <div className="w-6 text-center">
                  {item.isCurrentlyPlaying ? (
                    <EliteIcon name="volume_up" size={16} className="text-green-500" />
                  ) : (
                    <span className="text-gray-500 text-sm">{index + 1}</span>
                  )}
                </div>
                
                <img
                  src={item.albumArt || '/api/placeholder/40/40'}
                  alt={item.album}
                  className="w-10 h-10 rounded object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${
                    item.isCurrentlyPlaying ? 'text-green-500' : 'text-white'
                  }`}>
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-400 truncate">{item.artist}</p>
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFromQueue(item.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded-full hover:bg-white/10 transition-all text-gray-400"
                  title="Remove from queue"
                >
                  <EliteIcon name="close" size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// 📱 Device Selector Component
const DeviceSelector: React.FC<{
  devices: Device[];
  activeDevice: Device | null;
  isVisible: boolean;
  onClose: () => void;
  onDeviceSelect: (device: Device) => void;
}> = ({ devices, activeDevice, isVisible, onClose, onDeviceSelect }) => {
  if (!isVisible) return null;

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'Smartphone': return '📱';
      case 'Speaker': return '🔊';
      case 'TV': return '📺';
      default: return '💻';
    }
  };

  return (
    <div className="absolute bottom-full right-0 w-72 bg-black/95 backdrop-blur-xl border border-white/10 rounded-t-lg max-h-80 overflow-hidden animate-slide-up">
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h3 className="text-white font-semibold">Connect to a device</h3>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-white/10 transition-colors text-gray-400"
        >
          <EliteIcon name="close" size={20} />
        </button>
      </div>
      
      <div className="p-2">
        {devices.length === 0 ? (
          <div className="p-6 text-center text-gray-400">
            <EliteIcon name="devices" size={48} className="mx-auto mb-4 opacity-50" />
            <p>No devices found</p>
            <p className="text-sm mt-1">Make sure your device is connected</p>
          </div>
        ) : (
          <div className="space-y-1">
            {devices.map((device) => (
              <button
                key={device.id}
                onClick={() => onDeviceSelect(device)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors text-left ${
                  device.isActive ? 'bg-green-500/10' : ''
                }`}
              >
                <span className="text-xl">{getDeviceIcon(device.type)}</span>
                
                <div className="flex-1 min-w-0">
                  <p className={`font-medium truncate ${
                    device.isActive ? 'text-green-500' : 'text-white'
                  }`}>
                    {device.name}
                  </p>
                  <p className="text-xs text-gray-400">{device.type}</p>
                </div>
                
                {device.isActive && (
                  <div className="flex items-center space-x-2">
                    <EliteIcon name="volume_up" size={16} className="text-green-500" />
                    <span className="text-green-500 text-sm font-medium">
                      {device.volumePercent}%
                    </span>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// 🎯 Main ElitePlayer Component
const ElitePlayer: React.FC<ElitePlayerProps> = ({
  initialTrack,
  onTrackChange,
  onPlayStateChange,
  className = ''
}) => {
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    currentTime: 0,
    volume: 80,
    isMuted: false,
    shuffle: false,
    repeat: 'off',
    queue: [],
    currentTrack: initialTrack || null,
    devices: [
      { id: '1', name: 'This Computer', type: 'Computer', isActive: true, volumePercent: 80 },
      { id: '2', name: 'iPhone 15 Pro', type: 'Smartphone', isActive: false, volumePercent: 100 },
      { id: '3', name: 'Living Room Speaker', type: 'Speaker', isActive: false, volumePercent: 60 },
    ],
    activeDevice: null,
    showLyrics: false,
    showQueue: false,
    showDevices: false,
  });

  // 🎹 Keyboard Shortcuts
  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          handlePlayPause();
          break;
        case 'ArrowLeft':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handlePrevious();
          }
          break;
        case 'ArrowRight':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleNext();
          }
          break;
        case 'ArrowUp':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setPlayerState(prev => ({ 
              ...prev, 
              volume: Math.min(100, prev.volume + 10) 
            }));
          }
          break;
        case 'ArrowDown':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setPlayerState(prev => ({ 
              ...prev, 
              volume: Math.max(0, prev.volume - 10) 
            }));
          }
          break;
        case 'KeyM':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleMute();
          }
          break;
        case 'KeyL':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setPlayerState(prev => ({ ...prev, showLyrics: !prev.showLyrics }));
          }
          break;
        case 'KeyQ':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setPlayerState(prev => ({ ...prev, showQueue: !prev.showQueue }));
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, []);

  // 🎵 Player Functions
  const handlePlayPause = useCallback(() => {
    setPlayerState(prev => {
      const newIsPlaying = !prev.isPlaying;
      onPlayStateChange?.(newIsPlaying);
      return { ...prev, isPlaying: newIsPlaying };
    });
  }, [onPlayStateChange]);

  const handlePrevious = useCallback(() => {
    // Implementation for previous track
    console.log('Previous track');
  }, []);

  const handleNext = useCallback(() => {
    // Implementation for next track  
    console.log('Next track');
  }, []);

  const handleShuffle = useCallback(() => {
    setPlayerState(prev => ({ ...prev, shuffle: !prev.shuffle }));
  }, []);

  const handleRepeat = useCallback(() => {
    setPlayerState(prev => ({
      ...prev,
      repeat: prev.repeat === 'off' ? 'playlist' : prev.repeat === 'playlist' ? 'track' : 'off'
    }));
  }, []);

  const handleSeek = useCallback((time: number) => {
    setPlayerState(prev => ({ ...prev, currentTime: time }));
  }, []);

  const handleVolumeChange = useCallback((volume: number) => {
    setPlayerState(prev => ({ ...prev, volume, isMuted: false }));
  }, []);

  const handleMute = useCallback(() => {
    setPlayerState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  }, []);

  const handleDeviceSelect = useCallback((device: Device) => {
    setPlayerState(prev => ({
      ...prev,
      activeDevice: device,
      devices: prev.devices.map(d => ({ ...d, isActive: d.id === device.id })),
      showDevices: false
    }));
  }, []);

  // 🎯 Close panels when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setPlayerState(prev => ({
        ...prev,
        showLyrics: false,
        showQueue: false,
        showDevices: false,
      }));
    };

    if (playerState.showLyrics || playerState.showQueue || playerState.showDevices) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
    
    return undefined;
  }, [playerState.showLyrics, playerState.showQueue, playerState.showDevices]);

  return (
    <div className={`elite-player fixed bottom-0 left-0 right-0 z-50 ${className}`} onClick={(e) => e.stopPropagation()}>
      {/* Panels */}
      <LyricsPanel
        track={playerState.currentTrack}
        currentTime={playerState.currentTime}
        isVisible={playerState.showLyrics}
        onClose={() => setPlayerState(prev => ({ ...prev, showLyrics: false }))}
      />
      
      <QueuePanel
        queue={playerState.queue}
        isVisible={playerState.showQueue}
        onClose={() => setPlayerState(prev => ({ ...prev, showQueue: false }))}
        onTrackSelect={(track) => {
          setPlayerState(prev => ({ ...prev, currentTrack: track }));
          onTrackChange?.(track);
        }}
        onRemoveFromQueue={(trackId) => {
          setPlayerState(prev => ({
            ...prev,
            queue: prev.queue.filter(item => item.id !== trackId)
          }));
        }}
      />
      
      <DeviceSelector
        devices={playerState.devices}
        activeDevice={playerState.activeDevice}
        isVisible={playerState.showDevices}
        onClose={() => setPlayerState(prev => ({ ...prev, showDevices: false }))}
        onDeviceSelect={handleDeviceSelect}
      />

      {/* Main Player */}
      <div className="bg-black/95 backdrop-blur-xl border-t border-white/10 px-4 py-3">
        <div className="grid grid-cols-3 items-center gap-4 max-w-screen-2xl mx-auto">
          <TrackInfo
            track={playerState.currentTrack}
            isPlaying={playerState.isPlaying}
            onToggleLyrics={() => setPlayerState(prev => ({ ...prev, showLyrics: !prev.showLyrics }))}
            onToggleFavorite={() => console.log('Toggle favorite')}
            showLyrics={playerState.showLyrics}
          />
          
          <PlayerControls
            isPlaying={playerState.isPlaying}
            shuffle={playerState.shuffle}
            repeat={playerState.repeat}
            currentTime={playerState.currentTime}
            duration={playerState.currentTrack?.duration || 0}
            onPlayPause={handlePlayPause}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onShuffle={handleShuffle}
            onRepeat={handleRepeat}
            onSeek={handleSeek}
          />
          
          <VolumeControl
            volume={playerState.volume}
            isMuted={playerState.isMuted}
            onVolumeChange={handleVolumeChange}
            onMute={handleMute}
            onToggleQueue={() => setPlayerState(prev => ({ ...prev, showQueue: !prev.showQueue }))}
            onToggleDevices={() => setPlayerState(prev => ({ ...prev, showDevices: !prev.showDevices }))}
            showQueue={playerState.showQueue}
            showDevices={playerState.showDevices}
          />
        </div>
      </div>
    </div>
  );
};

export default ElitePlayer;
