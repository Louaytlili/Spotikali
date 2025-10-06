import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  standalone:true, selector:'app-avatar',
  imports:[CommonModule],
  template:`<img [src]="src" [style.width.px]="sizeAsNumber" [style.height.px]="sizeAsNumber"
    class="rounded-full ring-2 ring-white/10 shadow-[var(--ring)] object-cover" alt="">`
})
export class AvatarComponent{ @Input() src=''; @Input() size: number | string = 40; get sizeAsNumber(){ return typeof this.size === 'string' ? parseInt(this.size,10) || 40 : this.size; } } 
