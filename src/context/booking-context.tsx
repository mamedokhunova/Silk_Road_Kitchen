import { createContext, useContext, useState } from 'react';

import type { BookingDraft } from '@/types/booking';

type BookingContextValue = {
  draft: BookingDraft | null;
  setDraft: (draft: BookingDraft) => void;
  clearDraft: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [draft, setCurrentDraft] = useState<BookingDraft | null>(null);

  const value: BookingContextValue = {
    draft,
    setDraft: setCurrentDraft,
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
