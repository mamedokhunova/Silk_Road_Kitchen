import { useRouter } from 'expo-router';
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
  });
}

function BookingSummary({ booking }: { booking: Booking }) {
  return (
    <View style={styles.summary}>
      <SummaryRow label="Date" value={formatDate(booking.date)} />
      <SummaryRow label="Time" value={booking.time} />
      <SummaryRow label="Guests" value={String(booking.guests)} />
      <SummaryRow label="Name" value={booking.customer.name} />
      <SummaryRow label="Table" value={String(booking.table.number)} />
      {booking.preOrder ? (
        <>
          <View style={styles.divider} />
          <Text style={styles.orderHeading}>Pre-order</Text>
          {booking.preOrder.items.map((orderItem) => {
            const item = menuItems.find((menuItem) => menuItem.id === orderItem.menuItemId);
            if (!item) return null;
            return (
              <SummaryRow
                key={orderItem.menuItemId}
                label={`${orderItem.quantity} × ${item.name}`}
                value={`${orderItem.subtotal.toLocaleString('en-US')} UZS`}
              />
            );
          })}
          <SummaryRow
            label="Order total"
            value={`${booking.preOrder.total.toLocaleString('en-US')} UZS`}
            strong
          />
        </>
      ) : (
        <Text style={styles.noOrder}>No pre-order</Text>
      )}
    </View>
  );
}

function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, strong && styles.strong]}>{label}</Text>
      <Text style={[styles.rowValue, strong && styles.strong]}>{value}</Text>
    </View>
  );
}

export default function BookingConfirmedScreen() {
  const router = useRouter();
  const { draft, activeBooking, confirmDraft } = useBooking();

  if (activeBooking) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.successIcon}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
          <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
          <Text style={styles.title}>Booking confirmed</Text>
          <Text style={styles.subtitle}>Show this number when you arrive.</Text>
          <View style={styles.confirmationCard}>
            <Text style={styles.confirmationLabel}>CONFIRMATION NUMBER</Text>
            <Text selectable style={styles.confirmationNumber}>
              {activeBooking.confirmationNumber}
            </Text>
          </View>
          <BookingSummary booking={activeBooking} />
          <HomeButton
            label="Go to My Bookings"
            onPress={() => router.replace('/my-bookings')}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (!draft) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.title}>No booking to confirm</Text>
          <Text style={styles.subtitle}>Choose a table time to get started.</Text>
          <HomeButton label="Book a table" onPress={() => router.replace('/book-table')} />
        </View>
      </SafeAreaView>
    );
  }

  const preview: Booking = {
    ...draft,
    status: 'confirmed',
    confirmationNumber: '',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>FINAL STEP</Text>
        <Text style={styles.title}>Review your booking</Text>
        <Text style={styles.subtitle}>Please check the details before confirming.</Text>
        <BookingSummary booking={preview} />
        <HomeButton label="Confirm booking" onPress={confirmDraft} />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={styles.backButton}>
          <Text style={styles.backLabel}>Back to pre-order</Text>
        </Pressable>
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
    alignItems: 'stretch',
    padding: 20,
    paddingBottom: 32,
    gap: 14,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  successIcon: {
    width: 72,
    height: 72,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 36,
    backgroundColor: '#71834D',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
  },
  eyebrow: {
    color: '#8C492F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.7,
    textAlign: 'center',
  },
  title: {
    color: '#35231C',
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#604A3E',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  confirmationCard: {
    alignItems: 'center',
    padding: 20,
    borderRadius: 18,
    backgroundColor: '#F5E8D5',
    gap: 8,
  },
  confirmationLabel: {
    color: '#8C492F',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  confirmationNumber: {
    color: '#35231C',
    fontSize: 22,
    fontWeight: '800',
  },
  summary: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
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
  strong: {
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#E3D0B5',
  },
  orderHeading: {
    color: '#35231C',
    fontSize: 17,
    fontWeight: '800',
  },
  noOrder: {
    color: '#604A3E',
    fontSize: 14,
    fontStyle: 'italic',
  },
  backButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backLabel: {
    color: '#8C351F',
    fontSize: 16,
    fontWeight: '700',
  },
});
