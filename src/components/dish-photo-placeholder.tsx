import { StyleSheet, View } from 'react-native';

type DishPhotoPlaceholderProps = {
  compact?: boolean;
};

export function DishPhotoPlaceholder({ compact = false }: DishPhotoPlaceholderProps) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Dish photo placeholder"
      style={[styles.scene, compact ? styles.compactScene : styles.largeScene]}>
      <View style={styles.sun} />
      <View style={[styles.plate, compact && styles.compactPlate]}>
        <View style={styles.rice} />
        <View style={styles.carrot} />
        <View style={styles.herb} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBC899',
  },
  compactScene: {
    width: 96,
    height: 90,
    borderRadius: 14,
  },
  largeScene: {
    width: '100%',
    height: 240,
    borderRadius: 24,
  },
  sun: {
    position: 'absolute',
    top: 18,
    right: 24,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F7D884',
  },
  plate: {
    width: 148,
    height: 116,
    borderRadius: 80,
    borderWidth: 12,
    borderColor: '#FFF6E8',
    backgroundColor: '#C98246',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
  },
  compactPlate: {
    width: 70,
    height: 56,
    borderWidth: 7,
  },
  rice: {
    width: '70%',
    height: '55%',
    borderRadius: 40,
    backgroundColor: '#F3D18E',
  },
  carrot: {
    position: 'absolute',
    width: 34,
    height: 10,
    borderRadius: 6,
    backgroundColor: '#A94B2D',
    transform: [{ rotate: '28deg' }],
  },
  herb: {
    position: 'absolute',
    top: '30%',
    right: '25%',
    width: 12,
    height: 12,
    borderRadius: 12,
    backgroundColor: '#71834D',
  },
});
