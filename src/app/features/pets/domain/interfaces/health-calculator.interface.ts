import { Pet } from './pet.interface';
import { Health } from '../enums/health.enum';

export interface PetHealthCalculator {
  calculateHealth(pet: Pet): Health;
  calculateRatio(pet: Pet): number;
  applySpecialRules(pet: Pet): Health | null;
}
