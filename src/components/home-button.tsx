import { Pressable, StyleSheet, Text } from 'react-native';

type HomeButtonProps = {
  label: string;
  secondary?: boolean;
  onPress: () => void;
};

export function HomeButton({ label, secondary = false, onPress }: HomeButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondaryButton : styles.primaryButton,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primaryButton: {
    backgroundColor: '#A64227',
  },
  secondaryButton: {
    backgroundColor: '#FFF8ED',
    borderColor: '#A64227',
    borderWidth: 2,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryLabel: {
    color: '#8C351F',
  },
  pressed: {
    opacity: 0.82,
  },
});
