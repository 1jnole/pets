import { Pet } from '../domain/interfaces/pet.interface';
import { PetWithHealth } from '../data-access/store/pets.store';
import { calculateHealth } from './calculate-health';
import { Health } from '../domain/enums/health.enum';

export function enrichPetWithHealth(pet: Pet): PetWithHealth {
  const healthStatus: Health = calculateHealth(pet);
  const ratio: number = pet.weight / (pet.height * pet.length);

  return {
    ...pet,
    health: {
      status: healthStatus,
      ratio,
    },
  };
}
