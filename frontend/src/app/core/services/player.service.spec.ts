import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { PlayerService } from './player.service';

describe('PlayerService (basic)', () => {
  let service: PlayerService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    service = TestBed.inject(PlayerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('formatTime returns 0:00 for invalid durations', () => {
    expect(service.formatTime(0)).toBe('0:00');
    expect(service.formatTime(NaN)).toBe('0:00');
    expect(service.formatTime(Infinity)).toBe('0:00');
  });

  it('formatTime formats seconds correctly', () => {
    expect(service.formatTime(75)).toBe('1:15');
    expect(service.formatTime(9)).toBe('0:09');
    expect(service.formatTime(3600)).toBe('60:00');
  });
});
