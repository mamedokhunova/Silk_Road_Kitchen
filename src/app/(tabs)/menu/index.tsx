import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MenuItemCard } from '@/components/menu-item-card';
import { menuItems } from '@/data/menu-items';
import { menuCategories } from '@/types/menu-item';

export default function MenuScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('Plov');
  const visibleItems = menuItems.filter((item) => item.category === selectedCategory);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text style={styles.title}>Our menu</Text>
        <Text style={styles.subtitle}>Fresh favorites, made for sharing.</Text>

        <View style={styles.categories} accessibilityRole="tablist">
          {menuCategories.map((category) => {
            const selected = category === selectedCategory;
            return (
              <Pressable
                key={category}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => setSelectedCategory(category)}
                style={[styles.categoryButton, selected && styles.categorySelected]}>
                <Text style={[styles.categoryLabel, selected && styles.categoryLabelSelected]}>
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.items}>
          {visibleItems.length > 0 ? (
            visibleItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onPress={() =>
                  router.push({
                    pathname: '/menu/[dishId]',
                    params: { dishId: item.id },
                  })
                }
              />
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>{selectedCategory} are coming soon</Text>
              <Text style={styles.emptyText}>
                We’ll add these menu items in a future update.
              </Text>
            </View>
          )}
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
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    gap: 8,
  },
  eyebrow: {
    color: '#8C492F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.7,
  },
  title: {
    color: '#35231C',
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: '#604A3E',
    fontSize: 16,
    lineHeight: 23,
  },
  categories: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    marginBottom: 8,
  },
  categoryButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: '#F5E8D5',
  },
  categorySelected: {
    backgroundColor: '#A64227',
  },
  categoryLabel: {
    color: '#604A3E',
    fontSize: 16,
    fontWeight: '700',
  },
  categoryLabelSelected: {
    color: '#FFFFFF',
  },
  items: {
    gap: 12,
  },
  emptyCard: {
    marginTop: 8,
    padding: 24,
    borderRadius: 20,
    backgroundColor: '#F5E8D5',
  },
  emptyTitle: {
    color: '#35231C',
    fontSize: 18,
    fontWeight: '700',
  },
  emptyText: {
    marginTop: 8,
    color: '#604A3E',
    fontSize: 15,
    lineHeight: 22,
  },
});
