import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Player } from './Player';
import { Track, PlayerState, PlaylistState, UIState } from '../../types/player';

// Demo data for testing
const demoTracks: Track[] = [
  {
    id: '1',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    duration: 355,
    albumArt: 'https://example.com/queen-album.jpg',
    audioUrl: 'https://example.com/bohemian-rhapsody.mp3',
    lyrics: `[00:00.00]Is this the real life?\n[00:04.00]Is this just fantasy?\n[00:08.00]Caught in a landslide\n[00:12.00]No escape from reality`,
    genre: 'Rock',
    year: 1975,
    isLiked: false
  },
  {
    id: '2',
    title: 'Hotel California',
    artist: 'Eagles',
    album: 'Hotel California',
    duration: 391,
    albumArt: 'https://example.com/eagles-album.jpg',
    audioUrl: 'https://example.com/hotel-california.mp3',
    genre: 'Rock',
    year: 1976,
    isLiked: true
  },
  {
    id: '3',
    title: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    album: 'Led Zeppelin IV',
    duration: 482,
    albumArt: 'https://example.com/led-zeppelin-album.jpg',
    audioUrl: 'https://example.com/stairway-to-heaven.mp3',
    genre: 'Rock',
    year: 1971,
    isLiked: false
  }
];

export const PlayerExample: React.FC = () => {
  // Player state
  const [currentTrack, setCurrentTrack] = useState<Track | null>(demoTracks[0]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedTime, setBufferedTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  
  const [playerState, setPlayerState] = useState<PlayerState>({
    currentTrack: demoTracks[0],
    isPlaying: false,
    currentTime: 0,
    volume: 0.7,
    isMuted: false,
    isShuffled: false,
    repeatMode: 'off',
    isLoading: false,
    bufferedTime: 0,
    hasError: false
  });
  
  const [playlistState, setPlaylistState] = useState<PlaylistState>({
    queue: demoTracks,
    currentIndex: 0,
    history: [],
    shuffleMode: false,
    repeatMode: 'none'
  });
  
  const [uiState, setUIState] = useState<UIState>({
    isQueueVisible: false,
    isLyricsVisible: false,
    isVolumeControlVisible: true,
    isMobileLayout: false
  });
  
  // Audio element ref
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleDurationChange = () => setDuration(audio.duration);
    const handleProgress = () => {
      if (audio.buffered.length > 0) {
        setBufferedTime(audio.buffered.end(audio.buffered.length - 1));
      }
    };
    const handleLoadStart = () => setPlayerState(prev => ({ ...prev, isLoading: true }));
    const handleCanPlay = () => setPlayerState(prev => ({ ...prev, isLoading: false }));
    const handleError = () => setPlayerState(prev => ({ 
      ...prev, 
      hasError: true, 
      errorMessage: 'Failed to load audio',
      isLoading: false 
    }));
    
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('progress', handleProgress);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);
    
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('progress', handleProgress);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
    };
  }, [currentTrack]);
  
  // Player controls
  const handlePlay = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.play();
      setPlayerState(prev => ({ ...prev, isPlaying: true }));
    }
  }, []);
  
  const handlePause = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      setPlayerState(prev => ({ ...prev, isPlaying: false }));
    }
  }, []);
  
  const handleNext = useCallback(() => {
    const nextIndex = playlistState.currentIndex + 1;
    if (nextIndex < playlistState.queue.length) {
      setCurrentTrack(playlistState.queue[nextIndex]);
      setPlaylistState(prev => ({ ...prev, currentIndex: nextIndex }));
    }
  }, [playlistState.currentIndex, playlistState.queue]);
  
  const handlePrevious = useCallback(() => {
    const prevIndex = playlistState.currentIndex - 1;
    if (prevIndex >= 0) {
      setCurrentTrack(playlistState.queue[prevIndex]);
      setPlaylistState(prev => ({ ...prev, currentIndex: prevIndex }));
    }
  }, [playlistState.currentIndex, playlistState.queue]);
  
  const handleShuffle = useCallback(() => {
    setPlaylistState(prev => ({ ...prev, shuffleMode: !prev.shuffleMode }));
  }, []);
  
  const handleRepeat = useCallback(() => {
    setPlaylistState(prev => ({
      ...prev,
      repeatMode: prev.repeatMode === 'none' 
        ? 'all' 
        : prev.repeatMode === 'all' 
          ? 'one' 
          : 'none'
    }));
  }, []);
  
  const handleSeek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
      setCurrentTime(time);
    }
  }, []);
  
  const handleVolumeChange = useCallback((newVolume: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = newVolume;
      setVolume(newVolume);
      if (newVolume > 0 && playerState.isMuted) {
        setPlayerState(prev => ({ ...prev, isMuted: false }));
        audio.muted = false;
      }
    }
  }, [playerState.isMuted]);
  
  const handleMute = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      const newMuted = !playerState.isMuted;
      audio.muted = newMuted;
      setPlayerState(prev => ({ ...prev, isMuted: newMuted }));
    }
  }, [playerState.isMuted]);
  
  const handleTrackLike = useCallback((trackId: string) => {
    setPlaylistState(prev => ({
      ...prev,
      queue: prev.queue.map(track => 
        track.id === trackId 
          ? { ...track, isLiked: !track.isLiked }
          : track
      )
    }));
  }, []);
  
  const handleAddToPlaylist = useCallback((trackId: string) => {
    console.log('Add to playlist:', trackId);
    // Implement playlist functionality
  }, []);
  
  const handleQueueReorder = useCallback((fromIndex: number, toIndex: number) => {
    setPlaylistState(prev => {
      const newQueue = [...prev.queue];
      const [movedTrack] = newQueue.splice(fromIndex, 1);
      newQueue.splice(toIndex, 0, movedTrack);
      
      // Update current index if needed
      let newCurrentIndex = prev.currentIndex;
      if (fromIndex === prev.currentIndex) {
        newCurrentIndex = toIndex;
      } else if (fromIndex < prev.currentIndex && toIndex >= prev.currentIndex) {
        newCurrentIndex--;
      } else if (fromIndex > prev.currentIndex && toIndex <= prev.currentIndex) {
        newCurrentIndex++;
      }
      
      return {
        ...prev,
        queue: newQueue,
        currentIndex: newCurrentIndex
      };
    });
  }, []);
  
  const handleQueueRemove = useCallback((index: number) => {
    setPlaylistState(prev => {
      const newQueue = prev.queue.filter((_, i) => i !== index);
      let newCurrentIndex = prev.currentIndex;
      
      if (index === prev.currentIndex) {
        // Removing current track
        if (newQueue.length === 0) {
          setCurrentTrack(null);
          newCurrentIndex = 0;
        } else {
          newCurrentIndex = Math.min(prev.currentIndex, newQueue.length - 1);
          setCurrentTrack(newQueue[newCurrentIndex]);
        }
      } else if (index < prev.currentIndex) {
        newCurrentIndex--;
      }
      
      return {
        ...prev,
        queue: newQueue,
        currentIndex: newCurrentIndex
      };
    });
  }, []);
  
  const handleQueueSelect = useCallback((index: number) => {
    setCurrentTrack(playlistState.queue[index]);
    setPlaylistState(prev => ({ ...prev, currentIndex: index }));
  }, [playlistState.queue]);
  
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Demo Content */}
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Spotikali Music Player Demo</h1>
        
        {/* Current Track Display */}
        {currentTrack && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Now Playing</h2>
            <div className="flex items-center space-x-4">
              <img
                src={currentTrack.albumArt || '/api/placeholder/80/80'}
                alt={currentTrack.album}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h3 className="text-lg font-medium">{currentTrack.title}</h3>
                <p className="text-gray-400">{currentTrack.artist}</p>
                <p className="text-gray-500 text-sm">{currentTrack.album} • {currentTrack.year}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Player State Debug */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Player State (Debug)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Playing:</span>{' '}
              <span className={playerState.isPlaying ? 'text-green-400' : 'text-red-400'}>
                {playerState.isPlaying ? 'Yes' : 'No'}
              </span>
            </div>
            <div>
              <span className="text-gray-400">Time:</span>{' '}
              <span className="text-white">
                {Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')} / {Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}
              </span>
            </div>
            <div>
              <span className="text-gray-400">Volume:</span>{' '}
              <span className="text-white">{Math.round(volume * 100)}%</span>
            </div>
            <div>
              <span className="text-gray-400">Queue:</span>{' '}
              <span className="text-white">{playlistState.queue.length} tracks</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack?.audioUrl}
        preload="metadata"
      />
      
      {/* Player Component */}
      <Player
        currentTrack={currentTrack}
        playerState={playerState}
        playlistState={playlistState}
        uiState={uiState}
        currentTime={currentTime}
        duration={duration}
        bufferedTime={bufferedTime}
        volume={volume}
        onPlay={handlePlay}
        onPause={handlePause}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onShuffle={handleShuffle}
        onRepeat={handleRepeat}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onMute={handleMute}
        onTrackLike={handleTrackLike}
        onAddToPlaylist={handleAddToPlaylist}
        onQueueReorder={handleQueueReorder}
        onQueueRemove={handleQueueRemove}
        onQueueSelect={handleQueueSelect}
      />
    </div>
  );
};
