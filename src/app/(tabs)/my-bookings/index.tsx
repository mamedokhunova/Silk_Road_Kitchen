import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeButton } from '@/components/home-button';
import { useBooking } from '@/context/booking-context';
import type { Booking } from '@/types/booking';

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function BookingCard({
  booking,
  onPress,
}: {
  booking: Booking;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.bookingCard, pressed && styles.pressed]}>
      <View style={styles.cardTop}>
        <Text style={styles.bookingDate}>{formatDate(booking.date)}</Text>
        <Text style={styles.bookingTime}>{booking.time}</Text>
      </View>
      <Text style={styles.bookingSummary}>
        {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
        {booking.preOrder ? ' · Pre-order included' : ''}
      </Text>
      <Text style={styles.confirmationNumber}>{booking.confirmationNumber}</Text>
      <Text style={styles.viewDetails}>View booking details  ›</Text>
    </Pressable>
  );
}

export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings } = useBooking();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text style={styles.title}>My Bookings</Text>

        {bookings.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptyText}>
              Confirmed bookings will appear here for this app session.
            </Text>
            <HomeButton label="Book a table" onPress={() => router.push('/book-table')} />
          </View>
        ) : (
          <View style={styles.bookingList}>
            {bookings.map((booking) => (
              <BookingCard
                key={booking.confirmationNumber}
                booking={booking}
                onPress={() =>
                  router.push({
                    pathname: '/my-bookings/[confirmationNumber]',
                    params: { confirmationNumber: booking.confirmationNumber },
                  })
                }
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF8ED',
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: 20,
    paddingTop: 18,
    paddingBottom: 32,
    gap: 8,
  },
  eyebrow: {
    color: '#8C492F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.7,
  },
  title: {
    marginBottom: 12,
    color: '#35231C',
    fontSize: 32,
    fontWeight: '800',
  },
  emptyCard: {
    alignItems: 'stretch',
    padding: 22,
    borderRadius: 20,
    backgroundColor: '#F5E8D5',
    gap: 14,
  },
  emptyTitle: {
    color: '#35231C',
    fontSize: 22,
    fontWeight: '800',
  },
  emptyText: {
    color: '#604A3E',
    fontSize: 16,
    lineHeight: 23,
  },
  bookingList: {
    gap: 12,
  },
  bookingCard: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    gap: 9,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  bookingDate: {
    flex: 1,
    color: '#35231C',
    fontSize: 18,
    fontWeight: '800',
  },
  bookingTime: {
    color: '#8C351F',
    fontSize: 18,
    fontWeight: '800',
  },
  bookingSummary: {
    color: '#604A3E',
    fontSize: 15,
  },
  confirmationNumber: {
    color: '#35231C',
    fontSize: 14,
    fontWeight: '700',
  },
  viewDetails: {
    marginTop: 4,
    color: '#8C351F',
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.82,
  },
});
