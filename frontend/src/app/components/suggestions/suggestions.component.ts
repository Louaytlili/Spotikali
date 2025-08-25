import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-suggestions',
  standalone: true,
  template: `
    <aside class="suggestions panel">
      <h3>Suggested For You</h3>
      <ul>
        <li *ngFor="let s of suggestions">{{s}}</li>
      </ul>
    </aside>
  `,
  styles: [``],
  imports: [CommonModule]
})
export class SuggestionsComponent {
  suggestions = ['Lo-Fi Beats', 'Future House', 'Indie Mix', 'Deep Focus'];
}
