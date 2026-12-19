export type Customer = {
  name: string;
  phone: string;
};

export type RestaurantTable = {
  number: number;
  seats: number;
  isFree: boolean;
};

export type BookingDraft = {
  date: string;
  time: string;
  guests: number;
  customer: Customer;
  table: RestaurantTable;
};
