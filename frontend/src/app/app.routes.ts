import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { 
        path: '', 
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
      },
      { 
        path: 'search', 
        loadComponent: () => import('./features/search/search.component').then(m => m.SearchComponent)
      },
      { 
        path: 'library', 
        loadComponent: () => import('./features/library/library.component').then(m => m.LibraryComponent)
      },
      { 
        path: 'dashboard', 
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
