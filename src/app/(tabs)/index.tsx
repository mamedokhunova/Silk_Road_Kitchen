import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeButton } from '@/components/home-button';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>WELCOME TO</Text>
        <Text style={styles.title}>Silk Road Kitchen</Text>
        <Text style={styles.subtitle}>A warm welcome, a table full of flavor.</Text>

        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel="Illustration placeholder for a Silk Road Kitchen restaurant photo"
          style={styles.hero}>
          <View style={styles.sun} />
          <View style={styles.arch}>
            <View style={styles.archOpening}>
              <View style={styles.window} />
              <View style={styles.door} />
            </View>
          </View>
          <Text style={styles.heroCaption}>YOUR TABLE IS WAITING</Text>
        </View>

        <View style={styles.hoursCard}>
          <Text style={styles.hoursLabel}>OPEN DAILY</Text>
          <Text style={styles.hours}>9:00 – 00:00</Text>
        </View>

        <View style={styles.actions}>
          <HomeButton
            label="Book a table"
            onPress={() => router.push('/book-table')}
          />
          <HomeButton
            label="View menu"
            secondary
            onPress={() => router.push('/menu')}
          />
        </View>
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
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 28,
    alignItems: 'center',
  },
  eyebrow: {
    color: '#8C492F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    marginTop: 8,
    color: '#35231C',
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    color: '#604A3E',
    fontSize: 17,
    lineHeight: 24,
    textAlign: 'center',
  },
  hero: {
    width: '100%',
    height: 210,
    overflow: 'hidden',
    marginTop: 22,
    borderRadius: 24,
    backgroundColor: '#C76A3C',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  sun: {
    position: 'absolute',
    top: 22,
    right: 36,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F6C86D',
  },
  arch: {
    position: 'absolute',
    bottom: 0,
    width: 170,
    height: 172,
    padding: 14,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    backgroundColor: '#F4D5A8',
    justifyContent: 'flex-end',
  },
  archOpening: {
    height: 128,
    flexDirection: 'row',
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    backgroundColor: '#8C492F',
    overflow: 'hidden',
  },
  window: {
    flex: 1,
    margin: 12,
    borderRadius: 30,
    backgroundColor: '#E69A5B',
  },
  door: {
    width: 42,
    marginTop: 30,
    borderTopLeftRadius: 22,
    backgroundColor: '#613727',
  },
  heroCaption: {
    alignSelf: 'stretch',
    paddingVertical: 12,
    color: '#FFFFFF',
    backgroundColor: '#613727',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
  },
  hoursCard: {
    width: '100%',
    marginTop: 18,
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: '#F5E8D5',
  },
  hoursLabel: {
    color: '#8C492F',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  hours: {
    marginTop: 4,
    color: '#35231C',
    fontSize: 21,
    fontWeight: '700',
  },
  actions: {
    width: '100%',
    marginTop: 20,
    gap: 12,
  },
});
