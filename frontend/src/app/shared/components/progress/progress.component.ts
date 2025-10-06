import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  standalone:true, selector:'app-progress',
  imports:[CommonModule],
  template:`
  <div class="w-[560px] max-w-[70vw] h-2 bg-white/10 rounded-full relative cursor-pointer"
       (click)="onClick($event)">
    <div class="absolute left-0 top-0 h-2 rounded-full bg-gradient-to-r from-[var(--green)] to-[var(--cyan)]"
         [style.width.%]="value*100"></div>
    <div class="absolute -top-1.5 h-5 w-5 rounded-full bg-[var(--green)]"
         [style.left.%]="value*100"></div>
  </div>`,
})
export class ProgressComponent{
  @Input() value=0; @Output() seek = new EventEmitter<number>();
  onClick(e:MouseEvent){ const el=e.currentTarget as HTMLElement; this.seek.emit(e.offsetX/el.clientWidth); }
}
