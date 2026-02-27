import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    loadChildren: () => import('./features/pets/pets.routes').then((m) => m.PETS_ROUTES),
  },
];
