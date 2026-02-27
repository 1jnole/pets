import { TestBed } from '@angular/core/testing';
import { PetsStore, PetStoreType, PetWithHealth } from './pets.store';
import { PetsService } from '../api/pets.service';
import { of, throwError } from 'rxjs';
import { mockPetList, mockSinglePet } from '../api/mock-pets.mock';
import { ListResult } from '../../domain/types/query-params.type';
import { calculateHealth } from '../../utils/calculate-health';
import { provideZonelessChangeDetection } from '@angular/core';

describe('PetsStore', () => {
  let store: PetStoreType;
  let petsServiceSpy: jasmine.SpyObj<PetsService>;

  const mockListResult: ListResult<(typeof mockPetList)[0]> = {
    items: mockPetList,
    total: mockPetList.length,
  };

  beforeEach(() => {
    const spy = jasmine.createSpyObj('PetsService', ['list', 'getPetById']);

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        PetsStore,
        { provide: PetsService, useValue: spy },
      ],
    });

    store = TestBed.inject(PetsStore);
    petsServiceSpy = TestBed.inject(PetsService) as jasmine.SpyObj<PetsService>;
  });

  it('should be created', () => {
    expect(store).toBeTruthy();
  });

  it('should load pets correctly', () => {
    petsServiceSpy.list.and.returnValue(of(mockListResult));

    store.loadPets();

    expect(store.entities().length).toBe(mockPetList.length);
    expect(petsServiceSpy.list).toHaveBeenCalled();
    expect(store.loading()).toBeFalse();
    expect(store.page()).toBe(1);
  });

  it('should calculate health for loaded pets', () => {
    petsServiceSpy.list.and.returnValue(of(mockListResult));

    store.loadPets();

    const petsWithHealth = store.entities();
    expect(petsWithHealth.length).toBe(mockPetList.length);

    petsWithHealth.forEach((petWithHealth: PetWithHealth, index: number) => {
      const originalPet = mockPetList[index];
      expect(petWithHealth.id).toBe(originalPet.id);
      expect(petWithHealth.name).toBe(originalPet.name);
      expect(petWithHealth.health).toBeDefined();
      expect(petWithHealth.health.status).toBe(calculateHealth(originalPet));
      expect(petWithHealth.health.ratio).toBe(
        originalPet.weight / (originalPet.height * originalPet.length)
      );
    });
  });

  it('should handle error when loading pets fails', () => {
    const errorMessage = 'Network error';
    petsServiceSpy.list.and.returnValue(throwError(() => new Error(errorMessage)));

    store.loadPets();

    expect(store.loading()).toBeFalse();
    expect(store.error()).toBe(errorMessage);
    expect(store.entities().length).toBe(0);
  });

  it('should load more pets and append to existing list', () => {
    petsServiceSpy.list.and.returnValue(of(mockListResult));
    store.loadPets();

    const initialCount = store.entities().length;
    expect(store.page()).toBe(1);

    const newPet = {
      id: 5,
      name: 'Charlie',
      kind: 'dog',
      weight: 30,
      height: 65,
      length: 85,
      photo_url: 'https://example.com/charlie.jpg',
      description: 'A new friendly dog',
    };
    const morePets = [newPet];
    const moreResult: ListResult<typeof newPet> = {
      items: morePets,
      total: morePets.length,
    };
    petsServiceSpy.list.and.returnValue(of(moreResult));

    store.loadMorePets();

    expect(store.page()).toBe(2);
    expect(store.entities().length).toBeGreaterThan(initialCount);
    expect(petsServiceSpy.list).toHaveBeenCalledTimes(2);
    expect(store.loading()).toBeFalse();
  });

  it('should load pet by id correctly', () => {
    petsServiceSpy.getPetById.and.returnValue(of(mockSinglePet));

    store.loadPetById(1);

    const selectedPet = store.selectedPet();
    expect(selectedPet).toBeTruthy();
    expect(selectedPet?.id).toBe(mockSinglePet.id);
    expect(selectedPet?.name).toBe(mockSinglePet.name);
    expect(selectedPet?.health).toBeDefined();
    expect(selectedPet?.health.status).toBe(calculateHealth(mockSinglePet));
    expect(petsServiceSpy.getPetById).toHaveBeenCalledWith(1);
    expect(store.detailLoading()).toBeFalse();
  });

  it('should handle error when loading pet by id fails', () => {
    const errorMessage = 'Pet not found';
    petsServiceSpy.getPetById.and.returnValue(throwError(() => new Error(errorMessage)));

    store.loadPetById(999);

    expect(store.detailLoading()).toBeFalse();
    expect(store.detailError()).toBe(errorMessage);
    expect(store.selectedPet()).toBeNull();
  });

  it('should calculate pet of the day id from loaded pets', () => {
    petsServiceSpy.list.and.returnValue(of(mockListResult));

    store.loadPets();

    const petOfTheDayId = store.petOfTheDayId();
    expect(petOfTheDayId).toBeTruthy();

    const petIds = store.entities().map((p) => p.id);
    expect(petIds).toContain(petOfTheDayId!);
  });

  it('should return null pet of the day id when no pets loaded', () => {
    expect(store.petOfTheDayId()).toBeNull();
  });

  it('should maintain same pet of the day id when loading more pets', () => {
    petsServiceSpy.list.and.returnValue(of(mockListResult));

    store.loadPets();
    const firstPetOfTheDay = store.petOfTheDayId();

    const newPet = {
      id: 5,
      name: 'Charlie',
      kind: 'dog',
      weight: 30,
      height: 65,
      length: 85,
      photo_url: 'https://example.com/charlie.jpg',
      description: 'A new friendly dog',
    };
    const moreResult: ListResult<typeof newPet> = {
      items: [newPet],
      total: 1,
    };
    petsServiceSpy.list.and.returnValue(of(moreResult));

    store.loadMorePets();
    const secondPetOfTheDay = store.petOfTheDayId();

    expect(firstPetOfTheDay).toBe(secondPetOfTheDay);
    expect(firstPetOfTheDay).toBeTruthy();
  });

  it('should NOT recalculate pet of the day id when sorting changes', () => {
    petsServiceSpy.list.and.returnValue(of(mockListResult));

    store.loadPets();
    const firstPetOfTheDay = store.petOfTheDayId();

    const differentPets = [mockPetList[3], mockPetList[1]];
    const differentResult: ListResult<(typeof mockPetList)[0]> = {
      items: differentPets,
      total: 2,
    };
    petsServiceSpy.list.and.returnValue(of(differentResult));

    store.setSort('weight', 'asc');
    const secondPetOfTheDay = store.petOfTheDayId();

    expect(firstPetOfTheDay).toBe(secondPetOfTheDay);
    expect(firstPetOfTheDay).toBeTruthy();
  });
});
