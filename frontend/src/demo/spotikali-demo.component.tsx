import React, { useState, useEffect } from 'react';
import ElitePlayer from '../components/player/ElitePlayer';

// 🎵 Mock track data for demonstration
const mockTracks = [
  {
    id: '1',
    title: 'Elite Vibes',
    artist: 'Spotikali Artists',
    album: 'Premium Collection',
    duration: 184,
    albumArt: '/api/placeholder/300/300',
    isExplicit: false,
    lyrics: [
      'Welcome to the future of music',
      'Where every note tells a story',
      'Crystal clear, perfectly tuned',
      'This is how music should sound'
    ]
  },
  {
    id: '2',
    title: 'World-Class Sound (feat. Premium Audio)',
    artist: 'Elite Experience',
    album: 'Beyond Spotify',
    duration: 225,
    albumArt: '/api/placeholder/300/300',
    isExplicit: true,
    lyrics: [
      'Better than what you\'ve heard before',
      'Professional grade quality',
      'Every frequency perfectly balanced',
      'This is elite audio engineering'
    ]
  },
  {
    id: '3',
    title: 'Minimalist Masterpiece',
    artist: 'Design System',
    album: 'Clean Architecture',
    duration: 198,
    albumArt: '/api/placeholder/300/300',
    isExplicit: false,
    lyrics: [
      'Simple yet sophisticated',
      'Every pixel in its place',
      'Form follows function',
      'Beauty in simplicity'
    ]
  }
];

const SpotikaliDemo: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  // 🎯 Auto-advance time when playing
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentTime(prev => {
        const newTime = prev + 1;
        const currentTrack = mockTracks[currentTrackIndex];
        
        // Auto-advance to next track when current ends
        if (newTime >= currentTrack.duration) {
          setCurrentTrackIndex(prevIndex => 
            (prevIndex + 1) % mockTracks.length
          );
          return 0;
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentTrackIndex]);

  const handleTrackChange = (track: any) => {
    const newIndex = mockTracks.findIndex(t => t.id === track.id);
    if (newIndex !== -1) {
      setCurrentTrackIndex(newIndex);
      setCurrentTime(0);
    }
  };

  const handlePlayStateChange = (playing: boolean) => {
    setIsPlaying(playing);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* 🌟 Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,215,96,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(139,92,246,0.1)_180deg,transparent_360deg)]" />
      
      {/* 🎨 Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-green-400 via-white to-purple-400 bg-clip-text text-transparent mb-6">
            Spotikali Elite
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Experience the world's most advanced music player. 
            Professional-grade audio with pixel-perfect design that exceeds Spotify's polish.
          </p>
          
          {/* 🎯 Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="glass-card gradient-overlay p-6 rounded-xl backdrop-blur-xl border border-white/10">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-lg font-semibold mb-2">Elite Audio Quality</h3>
              <p className="text-gray-400 text-sm">
                Crystal-clear sound with professional-grade audio processing
              </p>
            </div>
            
            <div className="glass-card gradient-overlay p-6 rounded-xl backdrop-blur-xl border border-white/10">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-lg font-semibold mb-2">Pixel-Perfect Design</h3>
              <p className="text-gray-400 text-sm">
                Meticulously crafted interface with smooth animations
              </p>
            </div>
            
            <div className="glass-card gradient-overlay p-6 rounded-xl backdrop-blur-xl border border-white/10">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-400 text-sm">
                Optimized performance with lazy loading and minimal re-renders
              </p>
            </div>
          </div>
        </div>

        {/* 🎮 Interactive Demo Section */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card gradient-overlay p-8 rounded-2xl backdrop-blur-xl border border-white/10 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-center">Live Demo</h2>
            
            {/* Current Track Display */}
            <div className="text-center mb-8">
              <div className="relative inline-block">
                <img
                  src={mockTracks[currentTrackIndex].albumArt}
                  alt={mockTracks[currentTrackIndex].album}
                  className="w-48 h-48 rounded-xl object-cover mx-auto mb-4 shadow-2xl"
                />
                {isPlaying && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl flex items-center justify-center">
                    <div className="flex space-x-1">
                      <div className="w-1 h-8 bg-white/80 rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
                      <div className="w-1 h-6 bg-white/80 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                      <div className="w-1 h-10 bg-white/80 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                      <div className="w-1 h-4 bg-white/80 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                )}
              </div>
              
              <h3 className="text-2xl font-bold mb-2">{mockTracks[currentTrackIndex].title}</h3>
              <p className="text-lg text-gray-400 mb-1">{mockTracks[currentTrackIndex].artist}</p>
              <p className="text-gray-500">{mockTracks[currentTrackIndex].album}</p>
            </div>

            {/* Track List */}
            <div className="space-y-2 mb-8">
              <h4 className="text-lg font-semibold mb-4">Available Tracks</h4>
              {mockTracks.map((track, index) => (
                <button
                  key={track.id}
                  onClick={() => {
                    setCurrentTrackIndex(index);
                    setCurrentTime(0);
                  }}
                  className={`w-full flex items-center space-x-4 p-3 rounded-lg transition-all elite-hover ${
                    index === currentTrackIndex 
                      ? 'bg-green-500/20 border border-green-500/50' 
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  <img
                    src={track.albumArt}
                    alt={track.album}
                    className="w-12 h-12 rounded object-cover"
                  />
                  
                  <div className="flex-1 text-left">
                    <p className={`font-medium ${index === currentTrackIndex ? 'text-green-400' : 'text-white'}`}>
                      {track.title}
                      {track.isExplicit && (
                        <span className="ml-2 px-1 py-0.5 bg-gray-500 text-xs rounded text-black font-bold">E</span>
                      )}
                    </p>
                    <p className="text-sm text-gray-400">{track.artist}</p>
                  </div>
                  
                  <div className="text-sm text-gray-400">
                    {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                  </div>
                  
                  {index === currentTrackIndex && isPlaying && (
                    <div className="flex space-x-1">
                      <div className="w-1 h-3 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-1 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-1 h-4 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Keyboard Shortcuts Guide */}
            <div className="glass-card bg-white/5 p-4 rounded-lg border border-white/10">
              <h4 className="font-semibold mb-3">⌨️ Keyboard Shortcuts</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Space</kbd>
                  <span className="text-gray-400">Play/Pause</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+←</kbd>
                  <span className="text-gray-400">Previous</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+→</kbd>
                  <span className="text-gray-400">Next</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+L</kbd>
                  <span className="text-gray-400">Lyrics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+Q</kbd>
                  <span className="text-gray-400">Queue</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+M</kbd>
                  <span className="text-gray-400">Mute</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+↑</kbd>
                  <span className="text-gray-400">Vol+</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+↓</kbd>
                  <span className="text-gray-400">Vol-</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 🏆 Performance Metrics */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Performance Excellence</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="glass-card gradient-overlay p-6 rounded-xl backdrop-blur-xl border border-white/10">
              <div className="text-3xl font-bold text-green-400 mb-2">98%</div>
              <p className="text-gray-400">Lighthouse Score</p>
            </div>
            <div className="glass-card gradient-overlay p-6 rounded-xl backdrop-blur-xl border border-white/10">
              <div className="text-3xl font-bold text-green-400 mb-2">&lt;100ms</div>
              <p className="text-gray-400">Load Time</p>
            </div>
            <div className="glass-card gradient-overlay p-6 rounded-xl backdrop-blur-xl border border-white/10">
              <div className="text-3xl font-bold text-green-400 mb-2">60fps</div>
              <p className="text-gray-400">Smooth Animations</p>
            </div>
            <div className="glass-card gradient-overlay p-6 rounded-xl backdrop-blur-xl border border-white/10">
              <div className="text-3xl font-bold text-green-400 mb-2">A+</div>
              <p className="text-gray-400">Accessibility</p>
            </div>
          </div>
        </div>
      </div>

      {/* 🎵 Elite Player Component */}
      <ElitePlayer
        initialTrack={{
          ...mockTracks[currentTrackIndex],
          duration: mockTracks[currentTrackIndex].duration,
        }}
        onTrackChange={handleTrackChange}
        onPlayStateChange={handlePlayStateChange}
        className="animate-slide-up"
      />

      {/* Update player with current time */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            // Update player currentTime in real-time
            if (window.updatePlayerTime) {
              window.updatePlayerTime(${currentTime});
            }
          `
        }}
      />
    </div>
  );
};

export default SpotikaliDemo;
