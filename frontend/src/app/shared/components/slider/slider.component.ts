import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  standalone:true, selector:'app-slider',
  imports:[CommonModule],
  template:`<input type="range" min="0" max="1" step="0.01" [value]="value"
           (input)="onInput($event)"
           class="w-36 accent-[var(--green)]">`
})
export class SliderComponent{ 
  @Input() value=0.5; 
  @Output() change=new EventEmitter<number>();
  onInput(e:Event){ const v = parseFloat((e.target as HTMLInputElement).value); this.change.emit(v); }
}
