import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./paginas/lista-personajes/lista-personajes')
        .then(m => m.ListaPersonajes)
  },
  {
    path: 'favoritos',
    loadComponent: () =>
      import('./paginas/favoritos/favoritos')
        .then(m => m.Favoritos)
  },
  {
    path: '**',
    redirectTo: ''
  }
];