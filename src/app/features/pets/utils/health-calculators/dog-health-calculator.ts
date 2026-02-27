import { BaseHealthCalculator } from './base-health-calculator';
import { Pet, Dog } from '../../domain/interfaces/pet.interface';
import { Health } from '../../domain/enums/health.enum';

export class DogHealthCalculator extends BaseHealthCalculator {
  override applySpecialRules(pet: Pet): Health | null {
    if (!this.isDog(pet)) {
      return null;
    }

    return null;
  }

  private isDog(pet: Pet): pet is Dog {
    return pet.kind === 'dog';
  }
}
