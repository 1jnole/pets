import { BaseHealthCalculator } from './base-health-calculator';
import { Pet, Cat } from '../../domain/interfaces/pet.interface';
import { Health } from '../../domain/enums/health.enum';

export class CatHealthCalculator extends BaseHealthCalculator {
  override applySpecialRules(pet: Pet): Health | null {
    if (!this.isCat(pet)) {
      return null;
    }

    if (pet.number_of_lives === 1) {
      return Health.UNHEALTHY;
    }

    return null;
  }

  private isCat(pet: Pet): pet is Cat {
    return pet.kind === 'cat';
  }
}
