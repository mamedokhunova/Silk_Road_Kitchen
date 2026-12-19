import type { RestaurantTable } from '@/types/booking';

export const bookingTimes = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30'];

const tablesByTime: Record<string, RestaurantTable[]> = {
  '18:00': [
    { number: 1, seats: 2, isFree: true },
    { number: 2, seats: 4, isFree: true },
  ],
  '18:30': [
    { number: 1, seats: 2, isFree: false },
    { number: 2, seats: 4, isFree: false },
  ],
  '19:00': [
    { number: 1, seats: 2, isFree: false },
    { number: 2, seats: 4, isFree: false },
    { number: 3, seats: 6, isFree: false },
  ],
  '19:30': [
    { number: 1, seats: 2, isFree: false },
    { number: 2, seats: 4, isFree: true },
    { number: 3, seats: 6, isFree: true },
  ],
  '20:00': [
    { number: 1, seats: 2, isFree: true },
    { number: 2, seats: 4, isFree: true },
  ],
  '20:30': [
    { number: 1, seats: 2, isFree: true },
    { number: 2, seats: 4, isFree: false },
  ],
};

export function findFreeTable(time: string, guests: number) {
  return tablesByTime[time]?.find((table) => table.isFree && table.seats >= guests);
}

export function findAlternativeTime(requestedTime: string, guests: number) {
  const requestedIndex = bookingTimes.indexOf(requestedTime);
  return bookingTimes
    .slice(requestedIndex + 1)
    .find((time) => findFreeTable(time, guests));
}
