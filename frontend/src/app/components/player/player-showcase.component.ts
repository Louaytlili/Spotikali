import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerControlsEnhancedComponent } from './player-controls-enhanced.component';
import { ProgressBarEnhancedComponent } from './progress-bar-enhanced.component';

@Component({
  selector: 'app-player-showcase',
  standalone: true,
  imports: [
    CommonModule,
    PlayerControlsEnhancedComponent,
    ProgressBarEnhancedComponent
  ],
  template: `
    <div class="showcase-container p-8 space-y-8 bg-gray-900 text-white min-h-screen">
      <h1 class="text-3xl font-bold mb-8">🎵 Spotikali Player - All Implementations</h1>
      
      <!-- Approach 1: Angular Components -->
      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-green-400">✅ Approach 1: Angular Components</h2>
        <p class="text-gray-300">Native Angular components converted from React with same functionality</p>
        
        <div class="bg-gray-800 rounded-lg p-6 space-y-4">
          <h3 class="text-lg font-medium">Enhanced Player Controls</h3>
          <app-player-controls-enhanced
            [isPlaying]="demoState.isPlaying"
            [isLoading]="demoState.isLoading"
            [shuffleMode]="demoState.shuffleMode"
            [repeatMode]="demoState.repeatMode"
            (playPause)="togglePlay()"
            (next)="nextTrack()"
            (previous)="prevTrack()"
            (shuffle)="toggleShuffle()"
            (repeat)="toggleRepeat()">
          </app-player-controls-enhanced>
        </div>
        
        <div class="bg-gray-800 rounded-lg p-6 space-y-4">
          <h3 class="text-lg font-medium">Enhanced Progress Bar</h3>
          <app-progress-bar-enhanced
            [currentTime]="demoState.currentTime"
            [duration]="demoState.duration"
            [bufferedTime]="demoState.bufferedTime"
            (seek)="onSeek($event)">
          </app-progress-bar-enhanced>
        </div>
      </section>

      <!-- Approach 2: React Integration -->
      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-blue-400">⚛️ Approach 2: React Integration</h2>
        <p class="text-gray-300">React components integrated into Angular via bridge component</p>
        
        <div class="bg-gray-800 rounded-lg p-6 space-y-4">
          <h3 class="text-lg font-medium">React Player Bridge</h3>
          <div class="text-sm text-yellow-400 mb-4">
            Note: React integration requires additional JSX configuration
          </div>
          <!-- React bridge would go here when properly configured -->
          <div class="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center text-gray-400">
            React Player Component
            <br />
            <small>(Requires JSX build configuration)</small>
          </div>
        </div>
      </section>

      <!-- Approach 3: Enhanced Angular Player -->
      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-purple-400">🚀 Approach 3: Enhanced Complete Player</h2>
        <p class="text-gray-300">Complete replacement of existing Angular player with enhanced features</p>
        
        <div class="bg-gray-800 rounded-lg p-6 space-y-4">
          <h3 class="text-lg font-medium">Full Featured Player (Ready to Replace Existing)</h3>
          <div class="text-sm text-green-400 mb-4">
            ✅ Mobile-first responsive design<br />
            ✅ Professional glassmorphism UI<br />
            ✅ TypeScript interfaces<br />
            ✅ Accessibility support<br />
            ✅ Performance optimizations
          </div>
          <!-- Enhanced player would be rendered here -->
          <div class="border-2 border-dashed border-green-600 rounded-lg p-8 text-center text-green-400">
            Enhanced Angular Player Component
            <br />
            <small>(app-player-enhanced)</small>
          </div>
        </div>
      </section>

      <!-- Implementation Status -->
      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-yellow-400">📋 Implementation Status</h2>
        
        <div class="grid md:grid-cols-3 gap-6">
          <div class="bg-gray-800 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-green-400 mb-4">✅ Completed</h3>
            <ul class="text-sm space-y-2 text-gray-300">
              <li>• React component architecture</li>
              <li>• TypeScript interfaces</li>
              <li>• Angular component conversions</li>
              <li>• Responsive design patterns</li>
              <li>• Professional UI/UX</li>
              <li>• React dependencies installed</li>
              <li>• Enhanced player component</li>
            </ul>
          </div>
          
          <div class="bg-gray-800 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-yellow-400 mb-4">⚠️ In Progress</h3>
            <ul class="text-sm space-y-2 text-gray-300">
              <li>• JSX build configuration</li>
              <li>• Service integration</li>
              <li>• Volume control component</li>
              <li>• Queue component conversion</li>
              <li>• Lyrics component conversion</li>
            </ul>
          </div>
          
          <div class="bg-gray-800 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-red-400 mb-4">🔄 Next Steps</h3>
            <ul class="text-sm space-y-2 text-gray-300">
              <li>• Keyboard shortcuts</li>
              <li>• Performance optimization</li>
              <li>• Complete service integration</li>
              <li>• Testing & validation</li>
              <li>• Production deployment</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Demo Controls -->
      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-gray-400">🎮 Demo Controls</h2>
        <div class="bg-gray-800 rounded-lg p-6">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span class="text-gray-400">Playing:</span>
              <span [class]="demoState.isPlaying ? 'text-green-400' : 'text-red-400'">
                {{ demoState.isPlaying ? 'Yes' : 'No' }}
              </span>
            </div>
            <div>
              <span class="text-gray-400">Shuffle:</span>
              <span [class]="demoState.shuffleMode ? 'text-green-400' : 'text-gray-500'">
                {{ demoState.shuffleMode ? 'On' : 'Off' }}
              </span>
            </div>
            <div>
              <span class="text-gray-400">Repeat:</span>
              <span class="text-white">{{ demoState.repeatMode }}</span>
            </div>
            <div>
              <span class="text-gray-400">Time:</span>
              <span class="text-white">{{ formatTime(demoState.currentTime) }} / {{ formatTime(demoState.duration) }}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class PlayerShowcaseComponent {
  demoState = {
    isPlaying: false,
    isLoading: false,
    shuffleMode: false,
    repeatMode: 'none' as 'none' | 'one' | 'all',
    currentTime: 45,
    duration: 180,
    bufferedTime: 90
  };

  togglePlay(): void {
    this.demoState.isPlaying = !this.demoState.isPlaying;
  }

  nextTrack(): void {
    console.log('Next track');
    this.demoState.currentTime = 0;
  }

  prevTrack(): void {
    console.log('Previous track');
    this.demoState.currentTime = 0;
  }

  toggleShuffle(): void {
    this.demoState.shuffleMode = !this.demoState.shuffleMode;
  }

  toggleRepeat(): void {
    const modes: ('none' | 'one' | 'all')[] = ['none', 'one', 'all'];
    const currentIndex = modes.indexOf(this.demoState.repeatMode);
    this.demoState.repeatMode = modes[(currentIndex + 1) % modes.length];
  }

  onSeek(time: number): void {
    this.demoState.currentTime = time;
    console.log('Seek to:', time);
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}
