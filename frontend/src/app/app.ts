import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayerComponent, SidebarComponent, PlaylistGridComponent, SuggestionsComponent, SearchBarComponent, ProfileComponent } from './components';
import { ThemeService } from './core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PlayerComponent, SidebarComponent, PlaylistGridComponent, SuggestionsComponent, SearchBarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  protected readonly title = signal('frontend');
  private theme = inject(ThemeService);

  ngOnInit() {
    this.theme.init();
  }

  toggleTheme() {
    this.theme.toggle();
  }
}
