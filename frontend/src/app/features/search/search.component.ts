import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { TrackRowComponent } from '../../shared/components/track-row/track-row.component';

@Component({
  standalone:true, selector:'app-search', imports:[CommonModule, TrackRowComponent],
  template:`
  <section class="px-8 pt-6 pb-24 space-y-6">
    <h1 class="text-2xl font-semibold">Search</h1>
    <div class="rounded-2xl p-4 bg-[var(--panel)]/60 border border-white/5 backdrop-blur-xl">
      <input class="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4
                    focus:ring-2 focus:ring-[var(--green)]/40 outline-none"
             placeholder="Type to filter mock tracks…" (input)="onInput($event)">
    </div>
    <div class="rounded-2xl bg-[var(--panel)]/40 border border-white/5">
      <app-track-row *ngFor="let t of filtered()" [cover]="t.cover" [title]="t.title"
        [artist]="t.artist" [album]="t.album" [duration]="toMin(t.duration)"></app-track-row>
    </div>
  </section>`,
})
export class SearchComponent{
  data=inject(DataService); q='';
  onInput(e:Event){ this.q = (e.target as HTMLInputElement).value; }
  filtered(){ return this.data.tracks().filter(t => (t.title+t.artist+t.album).toLowerCase().includes(this.q.toLowerCase())); }
  toMin(s:number){ const m=Math.floor(s/60), r=(s%60).toString().padStart(2,'0'); return `${m}:${r}`; }
}
