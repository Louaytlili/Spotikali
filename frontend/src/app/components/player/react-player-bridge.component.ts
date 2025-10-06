import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, AfterViewInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';
import { createRoot, Root } from 'react-dom/client';
import React from 'react';
import { Player } from '../../../components/player/Player';
import { Track, PlayerState, PlaylistState, UIState } from '../../core/models/player-angular.types';

@Component({
  selector: 'app-react-player-bridge',
  standalone: true,
  template: `<div #reactContainer class="react-player-container"></div>`,
  styles: [`
    .react-player-container {
      width: 100%;
      height: 100%;
    }
  `]
})
export class ReactPlayerBridgeComponent implements AfterViewInit, OnDestroy, OnChanges {
  @ViewChild('reactContainer', { static: true }) reactContainer!: ElementRef;
  
  // Inputs - match our React Player props
  @Input() currentTrack: Track | null = null;
  @Input() playerState: PlayerState = {
    currentTrack: null,
    isPlaying: false,
    currentTime: 0,
    volume: 0.7,
    isMuted: false,
    isShuffled: false,
    repeatMode: 'off',
    isLoading: false,
    bufferedTime: 0
  };
  @Input() playlistState: PlaylistState = {
    queue: [],
    currentIndex: 0,
    history: [],
    shuffleMode: false,
    repeatMode: 'none'
  };
  @Input() uiState: UIState = {
    isQueueVisible: false,
    isLyricsVisible: false,
    isVolumeControlVisible: true,
    isMobileLayout: false
  };
  @Input() currentTime = 0;
  @Input() duration = 0;
  @Input() bufferedTime = 0;
  @Input() volume = 0.7;

  // Outputs - React Player events
  @Output() play = new EventEmitter<void>();
  @Output() pause = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() shuffle = new EventEmitter<void>();
  @Output() repeat = new EventEmitter<void>();
  @Output() seek = new EventEmitter<number>();
  @Output() volumeChange = new EventEmitter<number>();
  @Output() mute = new EventEmitter<void>();
  @Output() trackLike = new EventEmitter<string>();
  @Output() addToPlaylist = new EventEmitter<string>();
  @Output() queueReorder = new EventEmitter<{ fromIndex: number; toIndex: number }>();
  @Output() queueRemove = new EventEmitter<number>();
  @Output() queueSelect = new EventEmitter<number>();

  private reactRoot: Root | null = null;

  ngAfterViewInit(): void {
    this.initializeReactComponent();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.reactRoot) {
      this.renderReactComponent();
    }
  }

  ngOnDestroy(): void {
    if (this.reactRoot) {
      this.reactRoot.unmount();
      this.reactRoot = null;
    }
  }

  private initializeReactComponent(): void {
    if (this.reactContainer) {
      this.reactRoot = createRoot(this.reactContainer.nativeElement);
      this.renderReactComponent();
    }
  }

  private renderReactComponent(): void {
    if (!this.reactRoot) return;

    const playerProps = {
      currentTrack: this.currentTrack,
      playerState: this.playerState,
      playlistState: this.playlistState,
      uiState: this.uiState,
      currentTime: this.currentTime,
      duration: this.duration,
      bufferedTime: this.bufferedTime,
      volume: this.volume,
      
      // Event handlers
      onPlay: () => this.play.emit(),
      onPause: () => this.pause.emit(),
      onNext: () => this.next.emit(),
      onPrevious: () => this.previous.emit(),
      onShuffle: () => this.shuffle.emit(),
      onRepeat: () => this.repeat.emit(),
      onSeek: (time: number) => this.seek.emit(time),
      onVolumeChange: (vol: number) => this.volumeChange.emit(vol),
      onMute: () => this.mute.emit(),
      onTrackLike: (trackId: string) => this.trackLike.emit(trackId),
      onAddToPlaylist: (trackId: string) => this.addToPlaylist.emit(trackId),
      onQueueReorder: (fromIndex: number, toIndex: number) => 
        this.queueReorder.emit({ fromIndex, toIndex }),
      onQueueRemove: (index: number) => this.queueRemove.emit(index),
      onQueueSelect: (index: number) => this.queueSelect.emit(index)
    };

    // Render React component
    this.reactRoot.render(
      React.createElement(Player, playerProps)
    );
  }
}
