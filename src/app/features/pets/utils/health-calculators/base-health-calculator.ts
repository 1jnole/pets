import { PetHealthCalculator } from '../../domain/interfaces/health-calculator.interface';
import { Pet } from '../../domain/interfaces/pet.interface';
import { Health } from '../../domain/enums/health.enum';
import { HealthRanges } from '../../domain/interfaces/health.interface';
import { DEFAULT_HEALTH_RANGES } from '../default-ranges.config';

export abstract class BaseHealthCalculator implements PetHealthCalculator {
  protected readonly ranges: HealthRanges;

  constructor(ranges: HealthRanges = DEFAULT_HEALTH_RANGES) {
    this.ranges = ranges;
  }

  calculateHealth(pet: Pet): Health {
    const specialHealth = this.applySpecialRules(pet);
    if (specialHealth !== null) {
      return specialHealth;
    }

    const ratio = this.calculateRatio(pet);
    return this.calculateHealthFromRatio(ratio);
  }

  calculateRatio(pet: Pet): number {
    return pet.weight / (pet.height * pet.length);
  }

  applySpecialRules(_pet: Pet): Health | null {
    return null;
  }

  protected calculateHealthFromRatio(ratio: number): Health {
    if (ratio >= this.ranges.veryHealthy.min && ratio < this.ranges.veryHealthy.max) {
      return Health.VERY_HEALTHY;
    }

    if (ratio >= this.ranges.healthy.min && ratio <= this.ranges.healthy.max) {
      return Health.HEALTHY;
    }

    return Health.UNHEALTHY;
  }
}
