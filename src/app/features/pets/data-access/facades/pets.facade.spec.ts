import { TestBed } from '@angular/core/testing';
import { PetsFacade } from './pets.facade';
import { PetsStore } from '../store/pets.store';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { mockPetsWithHealth, mockPetWithHealth } from '../api/mock-pets.mock';

describe('PetsFacade', () => {
  let service: PetsFacade;
  let storeSpy: any;

  beforeEach(() => {
    storeSpy = {
      entities: signal(mockPetsWithHealth),
      loading: signal(false),
      error: signal(null),
      hasMore: signal(true),
      page: signal(1),
      selectedPet: signal(mockPetWithHealth),
      detailLoading: signal(false),
      detailError: signal(null),
      sortOptions: signal(null),
      loadPets: jasmine.createSpy('loadPets'),
      loadMorePets: jasmine.createSpy('loadMorePets'),
      loadPetById: jasmine.createSpy('loadPetById'),
      setSort: jasmine.createSpy('setSort'),
    };

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        PetsFacade,
        { provide: PetsStore, useValue: storeSpy },
      ],
    });

    service = TestBed.inject(PetsFacade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call store.loadPets when loadPets is called', () => {
    service.loadPets();
    expect(storeSpy.loadPets).toHaveBeenCalled();
  });

  it('should call store.loadMorePets when loadMorePets is called', () => {
    service.loadMorePets();
    expect(storeSpy.loadMorePets).toHaveBeenCalled();
  });

  it('should call store.loadPetById when loadPetById is called', () => {
    service.loadPetById(1);
    expect(storeSpy.loadPetById).toHaveBeenCalledWith(1);
  });

  it('should call store.setSort when setSort is called with key and dir', () => {
    service.setSort('weight', 'desc');
    expect(storeSpy.setSort).toHaveBeenCalledWith('weight', 'desc');
  });

  it('should call store.setSort with default dir "asc" when dir is not provided', () => {
    service.setSort('name');
    expect(storeSpy.setSort).toHaveBeenCalledWith('name', 'asc');
  });

  it('should return null for currentSortField when sortOptions is null', () => {
    storeSpy.sortOptions.set(null);
    expect(service.currentSortField()).toBeNull();
  });

  it('should return correct sortKey for currentSortField when sortOptions is set', () => {
    storeSpy.sortOptions.set({ key: 'weight', dir: 'asc' });
    expect(service.currentSortField()).toBe('weight');
  });

  it('should return "asc" for currentSortDir when sortOptions is null', () => {
    storeSpy.sortOptions.set(null);
    expect(service.currentSortDir()).toBe('asc');
  });

  it('should return correct sortDir for currentSortDir when sortOptions is set', () => {
    storeSpy.sortOptions.set({ key: 'weight', dir: 'desc' });
    expect(service.currentSortDir()).toBe('desc');
  });
});
