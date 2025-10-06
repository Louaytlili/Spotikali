import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { PlaylistCardComponent } from '../../shared/components/playlist-card/playlist-card.component';

@Component({
  standalone:true, selector:'app-library', imports:[CommonModule, PlaylistCardComponent],
  template:`
  <section class="px-8 pt-6 pb-24">
    <h1 class="text-2xl font-semibold mb-4">Your Library</h1>
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
      <app-playlist-card *ngFor="let p of data.playlists()"
        [cover]="p.cover" [title]="p.title" [subtitle]="p.by"></app-playlist-card>
    </div>
  </section>
  `
})
export class LibraryComponent{ data=inject(DataService); }
