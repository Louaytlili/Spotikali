import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';

@Component({
  standalone: true,
  selector: 'app-shell',
  imports: [RouterOutlet, HeaderComponent],
  template: `
  <!-- 2-row layout: header + main (shell defers sidebar to app-level) -->
  <div class="grid grid-rows-[auto,1fr] min-h-screen">
    <!-- Row 1: header across -->
    <app-header></app-header>

    <!-- Row 2: main content only (app-level sidebar provides navigation) -->
    <main class="h-[calc(100vh-120px-64px)] overflow-y-auto">
      <router-outlet/>
    </main>

  <!-- Persistent player is provided at app-level footer; shell doesn't render another instance -->
  </div>
  `,
})
export class ShellComponent {}
