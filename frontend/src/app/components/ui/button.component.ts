import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `<button class="btn" [class.primary]="primary"><ng-content></ng-content></button>`,
  styles: [`.btn{padding:8px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.03);background:transparent;color:var(--text)} .btn.primary{background:linear-gradient(90deg,var(--neon-1),#00FFB2);color:#000}`]
})
export class ButtonComponent { @Input() primary = false }
