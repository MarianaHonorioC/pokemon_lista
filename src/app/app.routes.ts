import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'descobrir',
    loadComponent: () =>
      import('./descobrir/descobrir.page').then((m) => m.DescobrirPage),
  },
  {
    path: 'favoritos',
    loadComponent: () =>
      import('./favoritos/favoritos.page').then((m) => m.FavoritosPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
