import { computed, inject, Injectable } from '@angular/core';
import { PetsStore } from '../store/pets.store';
import { SortDir, SortKey } from '../../domain/types/query-params.type';

@Injectable({ providedIn: 'root' })
export class PetsFacade {
  private readonly store = inject(PetsStore);

  readonly petsWithHealth = this.store.entities;
  readonly loading = this.store.loading;
  readonly error = this.store.error;
  readonly hasMore = this.store.hasMore;
  readonly page = this.store.page;
  readonly petOfTheDayId = this.store.petOfTheDayId;

  readonly selectedPetWithHealth = this.store.selectedPet;
  readonly detailLoading = this.store.detailLoading;
  readonly detailError = this.store.detailError;

  readonly currentSortField = computed<SortKey | null>(() => {
    const sortOptions = this.store.sortOptions?.();
    return sortOptions?.key ?? null;
  });

  readonly currentSortDir = computed<SortDir>(() => {
    const sortOptions = this.store.sortOptions?.();
    return sortOptions?.dir ?? 'asc';
  });

  loadPets(): void {
    this.store.loadPets();
  }

  loadMorePets(): void {
    this.store.loadMorePets();
  }

  loadPetById(id: number): void {
    this.store.loadPetById(id);
  }

  setSort(key: SortKey, dir: SortDir = 'asc'): void {
    this.store.setSort(key, dir);
  }
}
