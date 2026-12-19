import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DishPhotoPlaceholder } from '@/components/dish-photo-placeholder';
import { HomeButton } from '@/components/home-button';
import { menuItems } from '@/data/menu-items';

export default function DishDetailsScreen() {
  const router = useRouter();
  const { dishId } = useLocalSearchParams<{ dishId: string }>();
  const item = menuItems.find((menuItem) => menuItem.id === dishId);

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.missing}>
          <Text style={styles.title}>Dish not found</Text>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backLabel}>Back to menu</Text>
          </Pressable>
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
          <Text style={styles.backLabel}>‹  Back to menu</Text>
        </Pressable>

        <DishPhotoPlaceholder />
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>{item.price.toLocaleString('en-US')} UZS</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.prepCard}>
          <Text style={styles.prepLabel}>PREPARATION TIME</Text>
          <Text style={styles.prepTime}>About {item.prepTime} minutes</Text>
        </View>

        <HomeButton
          label="Book a table"
          onPress={() => router.push('/book-table')}
        />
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
    gap: 14,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  backLabel: {
    color: '#8C351F',
    fontSize: 16,
    fontWeight: '700',
  },
  category: {
    marginTop: 4,
    color: '#8C492F',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  title: {
    color: '#35231C',
    fontSize: 30,
    fontWeight: '800',
  },
  price: {
    color: '#8C351F',
    fontSize: 22,
    fontWeight: '700',
  },
  description: {
    color: '#604A3E',
    fontSize: 17,
    lineHeight: 26,
  },
  prepCard: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: '#F5E8D5',
  },
  prepLabel: {
    color: '#8C492F',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  prepTime: {
    marginTop: 6,
    color: '#35231C',
    fontSize: 17,
    fontWeight: '700',
  },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 24,
  },
});
