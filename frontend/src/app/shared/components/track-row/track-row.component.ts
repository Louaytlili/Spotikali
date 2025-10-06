import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  standalone:true, selector:'app-track-row',
  imports:[CommonModule],
  template:`
  <div class="grid grid-cols-[48px,1fr,160px,48px] items-center gap-4 px-3 py-2 rounded-lg hover:bg-white/5">
    <img [src]="cover" class="h-12 w-12 rounded-md object-cover" alt="">
    <div class="min-w-0">
      <div class="text-sm font-medium truncate">{{title}}</div>
      <div class="text-xs text-white/60 truncate">{{artist}}</div>
    </div>
    <div class="text-xs text-white/50">{{album}}</div>
    <div class="text-xs text-white/60 text-right">{{duration}}</div>
  </div>`,
})
export class TrackRowComponent{
  @Input() cover=''; @Input() title=''; @Input() artist=''; @Input() album=''; @Input() duration='';
}
