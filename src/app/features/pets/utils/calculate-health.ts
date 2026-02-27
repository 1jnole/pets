import { Pet } from '../domain/interfaces/pet.interface';
import { Health } from '../domain/enums/health.enum';
import { HealthCalculatorFactory } from './health-calculators';

export function calculateHealth(pet: Pet): Health {
  const calculator = HealthCalculatorFactory.getCalculator(pet.kind);
  return calculator.calculateHealth(pet);
}
