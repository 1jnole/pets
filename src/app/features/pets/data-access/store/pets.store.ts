import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { entityConfig, setAllEntities, addEntities, withEntities } from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, exhaustMap, tap, Observable } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { enrichPetWithHealth } from '../../utils/enrich-pet-with-health';
import { Pet } from '../../domain/interfaces/pet.interface';
import { HealthInfo } from '../../domain/interfaces/health.interface';
import { PetsService } from '../api/pets.service';
import { ListOptions, ListResult, SortDir, SortKey } from '../../domain/types/query-params.type';
import { calculatePetOfTheDayId } from '../../utils/pet-of-the-day/calculate-pet-of-the-day';

export type PetWithHealth = Pet & {
  health: HealthInfo;
};

type PetsState = {
  loading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
  hasMore: boolean;
  sortOptions: { key: SortKey; dir: SortDir } | null;
  selectedPet: PetWithHealth | null;
  detailLoading: boolean;
  detailError: string | null;
  petOfTheDayId: number | null;
};

export type PetStoreType = InstanceType<typeof PetsStore>;

const petsEntityConfig = entityConfig({
  entity: {} as PetWithHealth,
  selectId: (pet): number => pet.id,
});

const initialState: PetsState = {
  loading: false,
  error: null,
  page: 1,
  pageSize: 10,
  hasMore: true,
  sortOptions: null,
  selectedPet: null,
  detailLoading: false,
  detailError: null,
  petOfTheDayId: null,
};

export const PetsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withDevtools('pets'),
  withEntities(petsEntityConfig),
  withMethods((store) => ({
    _setLoading(value: boolean): void {
      patchState(store, { loading: value });
    },
    _setError(error: string): void {
      patchState(store, { loading: false, error });
    },
    _setDetailLoading(value: boolean): void {
      patchState(store, { detailLoading: value });
    },
    _setDetailError(error: string): void {
      patchState(store, { detailLoading: false, detailError: error });
    },
    _setSelectedPet(pet: PetWithHealth | null): void {
      patchState(store, { selectedPet: pet });
    },
    _setPets(petsWithHealth: PetWithHealth[]): void {
      const currentPetOfTheDayId = store.petOfTheDayId();

      const petOfTheDayId =
        currentPetOfTheDayId ?? calculatePetOfTheDayId(petsWithHealth.map((p) => p.id));

      patchState(store, setAllEntities(petsWithHealth, petsEntityConfig), {
        loading: false,
        error: null,
        page: 1,
        hasMore: petsWithHealth.length === store.pageSize(),
        petOfTheDayId,
      });
    },
    _addMorePets(petsWithHealth: PetWithHealth[], nextPage: number): void {
      patchState(store, addEntities(petsWithHealth, petsEntityConfig), {
        loading: false,
        page: nextPage,
        hasMore: petsWithHealth.length === store.pageSize(),
      });
    },
  })),
  withMethods((store, petsService = inject(PetsService)) => ({
    loadPets: rxMethod<void>(
      pipe(
        tap(() => {
          store._setLoading(true);
          patchState(store, { error: null, page: 1 });
        }),
        exhaustMap((): Observable<ListResult<Pet>> => {
          const options: ListOptions = {
            page: 1,
            perPage: store.pageSize(),
            sort: store.sortOptions() ?? undefined,
          };
          return petsService.list(options).pipe(
            tapResponse({
              next: (result: ListResult<Pet>): void => {
                const petsWithHealth: PetWithHealth[] = result.items.map(enrichPetWithHealth);
                store._setPets(petsWithHealth);
              },
              error: (err: any): void => {
                store._setError(err?.message || 'Failed to load pets');
              },
              finalize: (): void => store._setLoading(false),
            })
          );
        })
      )
    ),
    loadMorePets: rxMethod<void>(
      pipe(
        tap(() => {
          store._setLoading(true);
          patchState(store, { error: null });
        }),
        exhaustMap((): Observable<ListResult<Pet>> => {
          const nextPage: number = store.page() + 1;
          const options: ListOptions = {
            page: nextPage,
            perPage: store.pageSize(),
            sort: store.sortOptions() ?? undefined,
          };
          return petsService.list(options).pipe(
            tapResponse({
              next: (result: ListResult<Pet>): void => {
                const petsWithHealth: PetWithHealth[] = result.items.map(enrichPetWithHealth);
                store._addMorePets(petsWithHealth, nextPage);
              },
              error: (err: any): void => {
                store._setError(err?.message || 'Failed to load more pets');
              },
              finalize: (): void => store._setLoading(false),
            })
          );
        })
      )
    ),
    loadPetById: rxMethod<number>(
      pipe(
        tap(() => {
          store._setDetailLoading(true);
          store._setSelectedPet(null);
          patchState(store, { detailError: null });
        }),
        exhaustMap(
          (id: number): Observable<Pet> =>
            petsService.getPetById(id).pipe(
              tapResponse({
                next: (pet: Pet): void => {
                  const petWithHealth: PetWithHealth = enrichPetWithHealth(pet);
                  store._setSelectedPet(petWithHealth);
                },
                error: (err: any): void => {
                  store._setDetailError(err?.message || 'Failed to load pet');
                },
                finalize: (): void => store._setDetailLoading(false),
              })
            )
        )
      )
    ),
  })),
  withMethods((store) => ({
    setSort(key: SortKey, dir: SortDir = 'asc'): void {
      patchState(store, {
        sortOptions: { key, dir },
      });
      store.loadPets();
    },
  }))
);
