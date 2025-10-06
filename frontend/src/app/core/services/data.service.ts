import { Injectable, signal } from '@angular/core';
import { MOCK_PLAYLISTS, MOCK_TRACKS } from '../../mock/mock-data';

@Injectable({ providedIn: 'root' })
export class DataService {
  playlists = signal(MOCK_PLAYLISTS);
  tracks = signal(MOCK_TRACKS);
  user = signal({ name: 'NeoSynth', avatar:'/assets/profile.png', tier:'Premium' });
}
