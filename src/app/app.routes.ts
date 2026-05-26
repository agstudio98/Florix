import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home').then(m => m.HomePageComponent)
  },
  {
    path: 'catalog',
    loadComponent: () => import('./pages/catalog').then(m => m.CatalogPageComponent)
  },
  {
    path: 'support',
    loadComponent: () => import('./pages/support').then(m => m.SupportPageComponent)
  },
  {
    path: 'user',
    loadComponent: () => import('./pages/user').then(m => m.UserPageComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
