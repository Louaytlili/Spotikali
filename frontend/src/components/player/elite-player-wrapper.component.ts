import React from 'react';
import { createRoot } from 'react-dom/client';
import { Component, ElementRef, Input, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import ElitePlayer from '../../components/player/ElitePlayer';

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

@Component({
  selector: 'app-elite-player',
  template: '<div #reactContainer></div>',
  standalone: true
})
export class ElitePlayerAngularWrapper implements OnInit, OnDestroy {
  @Input() initialTrack?: Track;
  @Input() className?: string;
  @Output() trackChange = new EventEmitter<Track>();
  @Output() playStateChange = new EventEmitter<boolean>();

  private root: any;

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    this.renderReactComponent();
  }

  ngOnDestroy() {
    if (this.root) {
      this.root.unmount();
    }
  }

  private renderReactComponent() {
    const container = this.elementRef.nativeElement.querySelector('[data-react-container]') || 
                     this.elementRef.nativeElement.firstElementChild;
    
    if (container) {
      this.root = createRoot(container);
      this.root.render(
        React.createElement(ElitePlayer, {
          initialTrack: this.initialTrack,
          onTrackChange: (track: Track) => this.trackChange.emit(track),
          onPlayStateChange: (isPlaying: boolean) => this.playStateChange.emit(isPlaying),
          className: this.className
        })
      );
    }
  }

  // Update React component when Angular inputs change
  ngOnChanges() {
    if (this.root) {
      this.renderReactComponent();
    }
  }
}
