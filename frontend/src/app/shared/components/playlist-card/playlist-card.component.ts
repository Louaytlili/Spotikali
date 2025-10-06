import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  standalone:true, selector:'app-playlist-card',
  imports:[CommonModule],
  template:`
  <div class="group rounded-2xl p-3 bg-[var(--panel)]/60 border border-white/5 backdrop-blur-xl hover:scale-[1.02] hover:shadow-[var(--ring)] transition">
    <img [src]="cover" class="rounded-xl h-44 w-full object-cover mb-3" loading="lazy" alt="">
    <div class="text-sm font-semibold truncate">{{title}}</div>
    <div class="text-xs text-white/60">{{subtitle}}</div>
  </div>`,
})
export class PlaylistCardComponent{
  @Input() cover=''; @Input() title=''; @Input() subtitle='';
}
