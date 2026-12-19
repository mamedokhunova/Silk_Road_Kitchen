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
  preOrder?: PreOrder;
};

export type Booking = BookingDraft & {
  status: 'confirmed';
  confirmationNumber: string;
};

export type OrderItem = {
  menuItemId: string;
  quantity: number;
  subtotal: number;
};

export type PreOrder = {
  id: string;
  total: number;
  startCookingTime: string;
  items: OrderItem[];
};
