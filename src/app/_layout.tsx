import { Stack } from 'expo-router';

import { BookingProvider } from '@/context/booking-context';

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="book-table" />
        <Stack.Screen name="pre-order" />
        <Stack.Screen name="booking-confirmed" />
      </Stack>
    </BookingProvider>
  );
}
