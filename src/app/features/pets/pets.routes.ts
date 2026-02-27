import { Routes } from '@angular/router';
import { petDetailResolver } from './data-access/resolvers/pet-detail.resolver';

export const PETS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/pet-list/pet-list').then((m) => m.PetList),
  },
  {
    path: 'pet/:id',
    loadComponent: () => import('./pages/pet-detail/pet-detail').then((m) => m.PetDetail),
    resolve: { petData: petDetailResolver },
  },
];
