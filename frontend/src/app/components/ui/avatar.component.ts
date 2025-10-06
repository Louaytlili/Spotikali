import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  template: `<div class="avatar-wrap"><img [src]="src" [alt]="alt" class="avatar"/></div>`,
  styles: [`.avatar{width:40px;height:40px;border-radius:999px;object-fit:cover;border:2px solid rgba(255,255,255,0.04)}`]
})
export class AvatarComponent { @Input() src = '/assets/profile.png'; @Input() alt = 'avatar' }
