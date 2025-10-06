import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './layout/sidebar/sidebar.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent],
  template: `
  <div class="app-container">
    <aside class="sidebar">
      <app-sidebar></app-sidebar>
    </aside>

    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  </div>
  `,
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {}
