import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-player',
  imports: [CommonModule],
  template: `
    <div class="player-placeholder">
      <p>Elite Player Component - Under Construction</p>
      <p>The layout player component is now active at the bottom of the page.</p>
    </div>
  `,
  styles: [`
    .player-placeholder {
      padding: 20px;
      text-align: center;
      color: #b3b3b3;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      margin: 20px;
    }
  `]
})
export class PlayerComponent {
  // Simple placeholder component
}
