export function calculatePetOfTheDayId(petIds: number[], date: Date = new Date()): number | null {
  if (petIds.length === 0) return null;

  const seed = date.getUTCFullYear() * 10000 + (date.getUTCMonth() + 1) * 100 + date.getUTCDate();

  const index = seed % petIds.length;

  return petIds[index];
}
