import { Health } from '../domain/enums/health.enum';
import {
  mockCatWithOneLif as mockCatWithOneLife,
  mockHealthyCat,
  mockVeryHealthyDog,
} from '../data-access/api/mock-pets.mock';
import { calculateHealth } from './calculate-health';

describe('calculateHealth', () => {
  it('should return UNHEALTHY when cat has 1 life remaining (special rule)', () => {
    const health: Health = calculateHealth(mockCatWithOneLife);
    expect(health).toBe(Health.UNHEALTHY);
  });

  it('should return HEALTHY for cat with healthy ratio', () => {
    const health: Health = calculateHealth(mockHealthyCat);
    const ratio: number = mockHealthyCat.weight / (mockHealthyCat.height * mockHealthyCat.length);

    expect(ratio).toBeGreaterThanOrEqual(3);
    expect(ratio).toBeLessThanOrEqual(5);
    expect(health).toBe(Health.HEALTHY);
  });

  it('should return VERY_HEALTHY for dog with very healthy ratio', () => {
    const health: Health = calculateHealth(mockVeryHealthyDog);
    const ratio: number =
      mockVeryHealthyDog.weight / (mockVeryHealthyDog.height * mockVeryHealthyDog.length);

    expect(ratio).toBeGreaterThanOrEqual(2);
    expect(ratio).toBeLessThan(3);
    expect(health).toBe(Health.VERY_HEALTHY);
  });
});
