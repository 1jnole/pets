import { PetKind } from '../../domain/enums/pet-kind.enum';
import { Pet } from '../../domain/interfaces/pet.interface';
import { Health } from '../../domain/enums/health.enum';
import { PetWithHealth } from '../store/pets.store';

export const mockPetList: Pet[] = [
  {
    id: 1,
    name: 'Buddy',
    kind: PetKind.DOG,
    weight: 25,
    height: 60,
    length: 80,
    photo_url: 'https://example.com/buddy.jpg',
    description: 'A friendly golden retriever',
  },
  {
    id: 2,
    name: 'Whiskers',
    kind: PetKind.CAT,
    weight: 5,
    height: 25,
    length: 45,
    photo_url: 'https://example.com/whiskers.jpg',
    description: 'A playful tabby cat',
    number_of_lives: 9,
  },
  {
    id: 3,
    name: 'Rex',
    kind: PetKind.DOG,
    weight: 0.5,
    height: 10,
    length: 15,
    photo_url: 'https://example.com/rex.jpg',
    description: '',
  },
  {
    id: 4,
    name: 'Max-Maximilian III',
    kind: PetKind.CAT,
    weight: 100,
    height: 100,
    length: 150,
    photo_url: 'https://example.com/max.jpg',
    description: 'A'.repeat(500),
    number_of_lives: 9,
  },
];

export const mockSinglePet: Pet = {
  id: 1,
  name: 'Buddy',
  kind: PetKind.DOG,
  weight: 25,
  height: 60,
  length: 80,
  photo_url: 'https://example.com/buddy.jpg',
  description: 'A friendly golden retriever',
};

export const mockPetWithHealth: PetWithHealth = {
  id: 1,
  name: 'Buddy',
  kind: PetKind.DOG,
  weight: 25,
  height: 60,
  length: 80,
  photo_url: 'https://example.com/buddy.jpg',
  description: 'A friendly golden retriever',
  health: {
    status: Health.HEALTHY,
    ratio: 0.0052,
  },
};

export const mockPetsWithHealth: PetWithHealth[] = [
  {
    id: 1,
    name: 'Buddy',
    kind: PetKind.DOG,
    weight: 25,
    height: 60,
    length: 80,
    photo_url: 'https://example.com/buddy.jpg',
    description: 'A friendly golden retriever',
    health: {
      status: Health.HEALTHY,
      ratio: 0.0052,
    },
  },
  {
    id: 2,
    name: 'Whiskers',
    kind: PetKind.CAT,
    weight: 5,
    height: 25,
    length: 45,
    photo_url: 'https://example.com/whiskers.jpg',
    description: 'A playful tabby cat',
    number_of_lives: 9,
    health: {
      status: Health.HEALTHY,
      ratio: 0.0044,
    },
  },
];

export const mockCatWithOneLif: Pet = {
  id: 100,
  name: 'LastLife',
  kind: PetKind.CAT,
  weight: 4,
  height: 25,
  length: 50,
  photo_url: 'test.jpg',
  description: 'Cat with 1 life',
  number_of_lives: 1,
};

export const mockHealthyCat: Pet = {
  id: 101,
  name: 'HealthyCat',
  kind: PetKind.CAT,
  weight: 4500,
  height: 25,
  length: 45,
  photo_url: 'test.jpg',
  description: 'Healthy cat',
  number_of_lives: 9,
};

export const mockVeryHealthyDog: Pet = {
  id: 102,
  name: 'FitDog',
  kind: PetKind.DOG,
  weight: 15000,
  height: 60,
  length: 100,
  photo_url: 'test.jpg',
  description: 'Very healthy dog',
};
