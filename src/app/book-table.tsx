import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookTablePlaceholderScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.message}>
          Table booking is coming in a later phase.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
          <Text style={styles.backLabel}>Back to Home</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF8ED',
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    alignItems: 'center',
    gap: 16,
  },
  eyebrow: {
    color: '#8C492F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: '#35231C',
    fontSize: 32,
    fontWeight: '700',
  },
  message: {
    color: '#604A3E',
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
  },
  backButton: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: 16,
    backgroundColor: '#A64227',
  },
  backLabel: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.82,
  },
});
