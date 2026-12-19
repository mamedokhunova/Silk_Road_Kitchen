import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeButton } from '@/components/home-button';
import { useBooking } from '@/context/booking-context';
import { menuItems } from '@/data/menu-items';
import type { OrderItem, PreOrder } from '@/types/booking';

function isPreOrderAllowed(date: string, time: string) {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const bookingTime = new Date(year, month - 1, day, hour, minute).getTime();
  return bookingTime - Date.now() >= 2 * 60 * 60 * 1000;
}

export default function PreOrderScreen() {
  const router = useRouter();
  const { draft, setDraft } = useBooking();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const canPreOrder = draft ? isPreOrderAllowed(draft.date, draft.time) : false;

  const selectedItems = useMemo<OrderItem[]>(
    () => menuItems.flatMap((item) => {
      const quantity = quantities[item.id] ?? 0;
      return quantity > 0
        ? [{ menuItemId: item.id, quantity, subtotal: item.price * quantity }]
        : [];
    }),
    [quantities],
  );
  const total = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);

  function continueToConfirmation(withOrder: boolean) {
    if (!draft) return;
    let preOrder: PreOrder | undefined;
    if (withOrder && canPreOrder && selectedItems.length > 0) {
      const longestPrepTime = Math.max(
        ...selectedItems.map((orderItem) =>
          menuItems.find((item) => item.id === orderItem.menuItemId)?.prepTime ?? 0,
        ),
      );
      const [year, month, day] = draft.date.split('-').map(Number);
      const [hour, minute] = draft.time.split(':').map(Number);
      const cookingStart = new Date(year, month - 1, day, hour, minute - longestPrepTime);
      preOrder = {
        id: `PRE-${Date.now().toString(36).toUpperCase()}`,
        total,
        startCookingTime: `${String(cookingStart.getHours()).padStart(2, '0')}:${String(cookingStart.getMinutes()).padStart(2, '0')}`,
        items: selectedItems,
      };
    }
    const { preOrder: _previousOrder, ...bookingWithoutOrder } = draft;
    setDraft(preOrder ? { ...bookingWithoutOrder, preOrder } : bookingWithoutOrder);
    router.push('/booking-confirmed');
  }

  if (!draft) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.title}>No booking to update</Text>
          <Text style={styles.subtitle}>Choose a table time before adding a pre-order.</Text>
          <HomeButton label="Book a table" onPress={() => router.replace('/book-table')} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text style={styles.title}>Pre-order dishes</Text>
        <Text style={styles.subtitle}>Your table is booked for {draft.date} at {draft.time}.</Text>

        {!canPreOrder ? (
          <View style={styles.notice}>
            <Text style={styles.noticeText}>
              Pre-orders need at least two hours. You can still confirm your table without food.
            </Text>
          </View>
        ) : (
          <View style={styles.dishList}>
            {menuItems.map((item) => {
              const quantity = quantities[item.id] ?? 0;
              return (
                <View key={item.id} style={styles.dishCard}>
                  <View style={styles.dishInfo}>
                    <Text style={styles.dishName}>{item.name}</Text>
                    <Text style={styles.price}>{item.price.toLocaleString('en-US')} UZS each</Text>
                    {quantity > 0 ? (
                      <Text style={styles.subtotal}>
                        {quantity} × {item.name}: {(quantity * item.price).toLocaleString('en-US')} UZS
                      </Text>
                    ) : null}
                  </View>
                  <View style={styles.stepper}>
                    <QuantityButton
                      label="−"
                      accessibilityLabel={`Remove one ${item.name}`}
                      disabled={quantity === 0}
                      onPress={() => setQuantities((current) => ({ ...current, [item.id]: quantity - 1 }))}
                    />
                    <Text style={styles.quantity}>{quantity}</Text>
                    <QuantityButton
                      label="+"
                      accessibilityLabel={`Add one ${item.name}`}
                      disabled={quantity >= 8}
                      onPress={() => setQuantities((current) => ({ ...current, [item.id]: quantity + 1 }))}
                    />
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {canPreOrder && selectedItems.length > 0 ? (
          <View style={styles.totalCard}>
            <Text style={styles.totalLabel}>Order total</Text>
            <Text style={styles.total}>{total.toLocaleString('en-US')} UZS</Text>
          </View>
        ) : null}

        <HomeButton
          label={canPreOrder && selectedItems.length > 0 ? 'Continue with pre-order' : 'Continue without pre-order'}
          onPress={() => continueToConfirmation(canPreOrder && selectedItems.length > 0)}
        />
        {canPreOrder ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => continueToConfirmation(false)}
            style={styles.skipButton}>
            <Text style={styles.skipLabel}>Skip pre-order</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function QuantityButton({
  label,
  accessibilityLabel,
  disabled,
  onPress,
}: {
  label: string;
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.stepButton, disabled && styles.disabled]}>
      <Text style={styles.stepLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF8ED' },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center', padding: 20, paddingBottom: 32, gap: 14 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 },
  eyebrow: { color: '#8C492F', fontSize: 13, fontWeight: '700', letterSpacing: 1.7 },
  title: { color: '#35231C', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#604A3E', fontSize: 16, lineHeight: 24 },
  notice: { padding: 16, borderRadius: 16, backgroundColor: '#F5E8D5' },
  noticeText: { color: '#35231C', fontSize: 16, lineHeight: 24 },
  dishList: { gap: 10 },
  dishCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 18, backgroundColor: '#FFFFFF', gap: 12 },
  dishInfo: { flex: 1, gap: 4 },
  dishName: { color: '#35231C', fontSize: 17, fontWeight: '700' },
  price: { color: '#604A3E', fontSize: 14 },
  subtotal: { color: '#8C351F', fontSize: 14, fontWeight: '600' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#A64227' },
  disabled: { opacity: 0.4 },
  stepLabel: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },
  quantity: { minWidth: 18, color: '#35231C', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  totalCard: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderRadius: 16, backgroundColor: '#F5E8D5' },
  totalLabel: { color: '#35231C', fontSize: 17, fontWeight: '700' },
  total: { color: '#8C351F', fontSize: 17, fontWeight: '800' },
  skipButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  skipLabel: { color: '#8C351F', fontSize: 16, fontWeight: '700' },
});
