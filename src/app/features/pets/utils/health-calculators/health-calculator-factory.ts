import { PetHealthCalculator } from '../../domain/interfaces/health-calculator.interface';
import { DogHealthCalculator } from './dog-health-calculator';
import { CatHealthCalculator } from './cat-health-calculator';
import { UnknownPetCalculator } from './unknown-pet-calculator';

export class HealthCalculatorFactory {
  private static readonly calculators = new Map<string, PetHealthCalculator>([
    ['dog', new DogHealthCalculator()],
    ['cat', new CatHealthCalculator()],
  ]);

  private static readonly defaultCalculator = new UnknownPetCalculator();

  static getCalculator(petKind: string): PetHealthCalculator {
    return this.calculators.get(petKind.toLowerCase()) ?? this.defaultCalculator;
  }
}
