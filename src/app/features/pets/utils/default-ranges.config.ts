import { HealthRanges } from '../domain/interfaces/health.interface';

export const DEFAULT_HEALTH_RANGES: HealthRanges = {
  veryHealthy: { min: 2, max: 3 },
  healthy: { min: 3, max: 5 },
};
