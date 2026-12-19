import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { MenuItem } from '@/types/menu-item';
import { DishPhotoPlaceholder } from '@/components/dish-photo-placeholder';

type MenuItemCardProps = {
  item: MenuItem;
  onPress: () => void;
};

const formatPrice = (price: number) => `${price.toLocaleString('en-US')} UZS`;

export function MenuItemCard({ item, onPress }: MenuItemCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${formatPrice(item.price)}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <DishPhotoPlaceholder compact />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 110,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  details: {
    flex: 1,
    gap: 8,
  },
  name: {
    color: '#35231C',
    fontSize: 18,
    fontWeight: '700',
  },
  price: {
    color: '#8C351F',
    fontSize: 16,
    fontWeight: '700',
  },
  chevron: {
    color: '#8C492F',
    fontSize: 28,
    paddingHorizontal: 4,
  },
  pressed: {
    opacity: 0.82,
  },
});
