import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PetsFacade } from '../facades/pets.facade';

export const petDetailResolver: ResolveFn<void> = (route): void => {
  const petsFacade: PetsFacade = inject(PetsFacade);
  const id: number = Number(route.paramMap.get('id'));

  if (id) {
    petsFacade.loadPetById(id);
  }

  return;
};
