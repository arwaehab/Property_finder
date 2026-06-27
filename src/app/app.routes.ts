import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'properties' },

  {
    path: 'properties',
    loadComponent: () =>
      import('./features/properties/property-list/property-list.component')
        .then(m => m.PropertyListComponent)
  },

  {
    path: 'property/:id',
    loadComponent: () =>
      import('./features/properties/property-details/property-details.component')
        .then(m => m.PropertyDetailsComponent)
  },

  {
    path: 'search',
    loadComponent: () =>
      import('./features/properties/search-page/search-page.component')
        .then(m => m.SearchPageComponent)
  },

  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component')
        .then(m => m.NotFoundComponent)
  }
];
