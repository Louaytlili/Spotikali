import { Component } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  template: `
    <div class="search-container">
      <input class="search-input" placeholder="Search for songs, artists, albums..." aria-label="Search" />
    </div>
  `,
  styles: [`
    .search-container { width:100%; max-width:720px; }
    .search-input { width:100%; padding:10px 14px; border-radius:999px; border:1px solid rgba(255,255,255,0.04); background:rgba(255,255,255,0.02); color:var(--text); transition: box-shadow 240ms ease, transform 180ms ease; }
    .search-input:focus { outline:none; box-shadow: 0 8px 30px rgba(29,185,84,0.08); transform: translateY(-2px); border-color: var(--accent); }
  `]
})
export class SearchBarComponent {}
