import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeButton } from '@/components/home-button';
import { useBooking } from '@/context/booking-context';
import { menuItems } from '@/data/menu-items';
import type { Booking } from '@/types/booking';

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

function BookingDetails({ booking }: { booking: Booking }) {
  return (
    <View style={styles.card}>
      <DetailRow label="Confirmation number" value={booking.confirmationNumber} />
      <DetailRow label="Date" value={formatDate(booking.date)} />
      <DetailRow label="Time" value={booking.time} />
      <DetailRow label="Guests" value={String(booking.guests)} />
      <DetailRow label="Name" value={booking.customer.name} />
      <DetailRow label="Phone" value={booking.customer.phone} />
      <DetailRow label="Table" value={String(booking.table.number)} />
      {booking.preOrder ? (
        <>
          <View style={styles.divider} />
          <Text style={styles.orderTitle}>Pre-order</Text>
          {booking.preOrder.items.map((orderItem) => {
            const item = menuItems.find((menuItem) => menuItem.id === orderItem.menuItemId);
            if (!item) return null;
            return (
              <DetailRow
                key={item.id}
                label={`${orderItem.quantity} × ${item.name}`}
                value={`${orderItem.subtotal.toLocaleString('en-US')} UZS`}
              />
            );
          })}
          <DetailRow
            label="Order total"
            value={`${booking.preOrder.total.toLocaleString('en-US')} UZS`}
          />
        </>
      ) : (
        <Text style={styles.noOrder}>No pre-order for this booking.</Text>
      )}
    </View>
  );
}

export default function BookingDetailsScreen() {
  const router = useRouter();
  const { confirmationNumber } = useLocalSearchParams<{ confirmationNumber: string }>();
  const { bookings } = useBooking();
  const booking = bookings.find((item) => item.confirmationNumber === confirmationNumber);

  if (!booking) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.title}>Booking not available</Text>
          <Text style={styles.subtitle}>
            Bookings are kept for this app session and may no longer be available.
          </Text>
          <HomeButton label="Back to My Bookings" onPress={() => router.replace('/my-bookings')} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={styles.backButton}>
          <Text style={styles.backLabel}>‹  Back to My Bookings</Text>
        </Pressable>
        <Text style={styles.eyebrow}>CONFIRMED BOOKING</Text>
        <Text style={styles.title}>Your visit details</Text>
        <BookingDetails booking={booking} />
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
    paddingBottom: 32,
    gap: 14,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
  },
  backButton: {
    minHeight: 48,
    justifyContent: 'center',
  },
  backLabel: {
    color: '#8C351F',
    fontSize: 16,
    fontWeight: '700',
  },
  eyebrow: {
    color: '#8C492F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.7,
  },
  title: {
    color: '#35231C',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#604A3E',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  card: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    gap: 13,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
  },
  rowLabel: {
    flex: 1,
    color: '#604A3E',
    fontSize: 15,
  },
  rowValue: {
    flex: 1,
    color: '#35231C',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#E3D0B5',
  },
  orderTitle: {
    color: '#35231C',
    fontSize: 17,
    fontWeight: '800',
  },
  noOrder: {
    color: '#604A3E',
    fontSize: 14,
    fontStyle: 'italic',
  },
});
