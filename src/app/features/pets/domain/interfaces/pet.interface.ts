import { PetKind } from '../enums/pet-kind.enum';

export interface BasePet {
  id: number;
  name: string;
  weight: number;
  height: number;
  length: number;
  photo_url: string;
  description: string;
}

export interface Cat extends BasePet {
  kind: PetKind.CAT;
  number_of_lives: number;
}

export interface Dog extends BasePet {
  kind: PetKind.DOG;
}

export interface UnknownPet extends BasePet {
  kind: string;
  [key: string]: unknown;
}

export type Pet = Cat | Dog | UnknownPet;
