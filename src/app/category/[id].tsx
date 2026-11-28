import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  // Typed route param: /category/2 → id === '2'
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the matching Category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.meta}>Category ID: {category.id}</Text>
          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderTitle}>Products coming next 🛍️</Text>
            <Text style={styles.placeholderBody}>
              {category.name} items will be listed here in the next update.
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.centered}>
          <Text style={styles.notFoundEmoji}>🧭</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            We couldn&apos;t find a category with ID &quot;{id ?? ''}&quot;. Go back and pick one
            from Home.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8F3',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F2330',
  },
  meta: {
    fontSize: 14,
    color: '#6B7080',
    marginTop: 4,
  },
  placeholderCard: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ECE8DE',
  },
  placeholderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E2A5A',
  },
  placeholderBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4F5C',
    marginTop: 4,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  notFoundEmoji: {
    fontSize: 48,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#B42318',
    marginTop: 12,
  },
  notFoundBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A4F5C',
    textAlign: 'center',
    marginTop: 8,
  },
});
