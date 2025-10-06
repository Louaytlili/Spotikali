import { Component, Input } from '@angular/core';

// Lightweight lyrics panel stub to keep templates safe during dev.
@Component({
  standalone: true,
  selector: 'app-lyrics-panel',
  template: `<div class="lyrics-panel" aria-hidden="true">Lyrics disabled</div>`
})
export class LyricsPanelComponent {
  @Input() lines: string[] = [];
  @Input() active = 0;
}
