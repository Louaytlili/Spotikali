import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appGlowingBorder]',
  standalone: true,
})
export class GlowingBorderDirective {
  constructor(private el: ElementRef<HTMLDivElement>) {}

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    this.el.nativeElement.style.setProperty('--mouse-x', `${x}px`);
    this.el.nativeElement.style.setProperty('--mouse-y', `${y}px`);
  }
} 