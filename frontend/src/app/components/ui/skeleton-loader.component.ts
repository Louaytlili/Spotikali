import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [ngClass]="['skeleton', sizeClass, extraClass]"></div>
  `,
  styles: [``]
})
export class SkeletonLoaderComponent {
  @Input() size: 'card' | 'rect' | 'avatar' = 'rect';
  @Input() extraClass = '';
  get sizeClass() { return this.size === 'card' ? 'card' : this.size === 'avatar' ? 'avatar' : 'rect'; }
}
