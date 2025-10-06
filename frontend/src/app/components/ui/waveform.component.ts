import { Component, AfterViewInit } from '@angular/core';

// Minimal no-op waveform stub. Keeps the component available for imports
// but contains no lifecycle logic that could trigger runtime helpers.
@Component({
  standalone: true,
  selector: 'app-waveform',
  template: `<!-- waveform disabled (stub) -->`
})
export class WaveformComponent implements AfterViewInit {
  // intentionally empty stub
  ngAfterViewInit(): void {
    // noop - prevents older compiled lifecycle from invoking dev runtime helpers
  }
}
