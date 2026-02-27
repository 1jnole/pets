import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PetsService } from './pets.service';
import { Pet } from '../../domain/interfaces/pet.interface';
import { provideHttpClient } from '@angular/common/http';
import { ListResult } from '../../domain/types/query-params.type';
import { provideZonelessChangeDetection } from '@angular/core';
import { mockSinglePet, mockPetList } from './mock-pets.mock';

describe('PetsService', () => {
  let petService: PetsService;
  let httpMock: HttpTestingController;
  const baseUrl = 'https://my-json-server.typicode.com/Feverup/fever_pets_data/pets';

  beforeEach((): void => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        PetsService,
      ],
    });
    petService = TestBed.inject(PetsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach((): void => {
    httpMock.verify();
  });

  it('should be created', (): void => {
    expect(petService).toBeTruthy();
  });

  it('should get all pets with default options', (): void => {
    petService.list().subscribe((result: ListResult<Pet>): void => {
      expect(result.items).toEqual(mockPetList);
      expect(result.total).toBe(2);
    });

    const req = httpMock.expectOne((request): boolean => {
      return request.url === baseUrl;
    });
    expect(req.request.method).toBe('GET');
    expect(req.request.params.keys().length).toBe(0);

    req.flush(mockPetList, {
      headers: { 'x-total-count': '2' },
    });
  });

  it('should get pets with sort options', (): void => {
    petService.list({ sort: { key: 'weight', dir: 'asc' } }).subscribe((result) => {
      expect(result.items).toEqual(mockPetList);
      expect(result.total).toBe(2);
    });

    const req = httpMock.expectOne((request) => {
      return (
        request.url === baseUrl &&
        request.params.has('_sort') &&
        request.params.get('_sort') === 'weight' &&
        request.params.has('_order') &&
        request.params.get('_order') === 'asc'
      );
    });
    expect(req.request.method).toBe('GET');

    req.flush(mockPetList, {
      headers: { 'x-total-count': '2' },
    });
  });

  it('should get pets with pagination options', () => {
    petService.list({ page: 1, perPage: 10 }).subscribe((result) => {
      expect(result.items).toEqual(mockPetList);
      expect(result.total).toBe(2);
    });

    const req = httpMock.expectOne((request) => {
      return (
        request.url === baseUrl &&
        request.params.has('_page') &&
        request.params.get('_page') === '1' &&
        request.params.has('_limit') &&
        request.params.get('_limit') === '10'
      );
    });
    expect(req.request.method).toBe('GET');

    req.flush(mockPetList, {
      headers: { 'x-total-count': '2' },
    });
  });

  it('should get pet by id', () => {
    petService.getPetById(1).subscribe((pet) => {
      expect(pet).toEqual(mockSinglePet);
    });

    const req = httpMock.expectOne(`${baseUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockSinglePet);
  });
});
