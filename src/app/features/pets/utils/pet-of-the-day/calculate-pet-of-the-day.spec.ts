import { calculatePetOfTheDayId } from './calculate-pet-of-the-day';

describe('calculatePetOfTheDayId', () => {
  it('should return null for empty array', () => {
    expect(calculatePetOfTheDayId([])).toBeNull();
  });

  it('should return same pet ID for same date', () => {
    const petIds = [1, 2, 3, 4, 5];
    const testDate = new Date('2025-10-16T10:00:00Z');

    const result1 = calculatePetOfTheDayId(petIds, testDate);
    const result2 = calculatePetOfTheDayId(petIds, testDate);

    expect(result1).toBe(result2);
    expect(result1).not.toBeNull();
  });

  it('should return different pet ID on different date', () => {
    const petIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const date1 = new Date('2025-10-16T10:00:00Z');
    const date2 = new Date('2025-10-17T10:00:00Z');

    const result1 = calculatePetOfTheDayId(petIds, date1);
    const result2 = calculatePetOfTheDayId(petIds, date2);

    expect(petIds).toContain(result1!);
    expect(petIds).toContain(result2!);
    expect(result1).not.toBe(result2);
  });

  it('should return consistent result at different times on same day', () => {
    const petIds = [1, 2, 3, 4, 5];

    const time1 = new Date('2025-10-16T03:00:00Z');
    const result1 = calculatePetOfTheDayId(petIds, time1);

    const time2 = new Date('2025-10-16T15:00:00Z');
    const result2 = calculatePetOfTheDayId(petIds, time2);

    const time3 = new Date('2025-10-16T23:59:00Z');
    const result3 = calculatePetOfTheDayId(petIds, time3);

    expect(result1).toBe(result2);
    expect(result2).toBe(result3);
  });

  it('should return pet ID from the provided array', () => {
    const petIds = [10, 20, 30];
    const testDate = new Date('2025-10-16T10:00:00Z');

    const result = calculatePetOfTheDayId(petIds, testDate);

    expect(petIds).toContain(result!);
  });
});
