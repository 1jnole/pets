import { Health } from '../enums/health.enum';

export interface HealthInfo {
  status: Health;
  ratio: number;
}

export interface HealthRanges {
  veryHealthy: { min: number; max: number };
  healthy: { min: number; max: number };
}
