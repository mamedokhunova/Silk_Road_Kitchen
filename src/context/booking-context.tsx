import { createContext, useContext, useRef, useState } from 'react';

import type { Booking, BookingDraft } from '@/types/booking';

type BookingContextValue = {
  draft: BookingDraft | null;
  bookings: Booking[];
  activeBooking: Booking | null;
  setDraft: (draft: BookingDraft) => void;
  confirmDraft: () => Booking | null;
  clearDraft: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [draft, setCurrentDraft] = useState<BookingDraft | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const confirmationCounter = useRef(0);

  function setDraft(nextDraft: BookingDraft) {
    setCurrentDraft(nextDraft);
    setActiveBooking(null);
  }

  function confirmDraft() {
    if (!draft) return activeBooking;
    confirmationCounter.current += 1;
    const confirmationNumber = `SRK-${Date.now().toString(36).toUpperCase()}-${String(
      confirmationCounter.current,
    ).padStart(3, '0')}`;
    const booking: Booking = {
      ...draft,
      status: 'confirmed',
      confirmationNumber,
    };
    setBookings((current) => [booking, ...current]);
    setCurrentDraft(null);
    setActiveBooking(booking);
    return booking;
  }

  const value: BookingContextValue = {
    draft,
    bookings,
    activeBooking,
    setDraft,
    confirmDraft,
    clearDraft: () => setCurrentDraft(null),
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used inside BookingProvider');
  }
  return context;
}
