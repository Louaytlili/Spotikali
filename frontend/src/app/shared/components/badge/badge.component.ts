import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  standalone:true, selector:'app-badge',
  imports:[CommonModule],
  template:`<span class="px-2.5 py-1 rounded-full text-[11px] font-medium
     bg-gradient-to-r from-[var(--green)] to-[var(--cyan)] text-black shadow-[var(--ring)]">{{label}}</span>`
})
export class BadgeComponent{ @Input() label=''; }
