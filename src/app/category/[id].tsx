import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  // Typed route param: /category/2 → id === '2'
  const { id } = useLocalSearchParams<{ id: string }>();

  // find → one Category (or undefined); filter → all Products of that category.
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Placeholder only: there is no cart state in this project.
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is coming soon!`);
  };

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centered}>
          <Text style={styles.notFoundEmoji}>🧭</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            We couldn&apos;t find a category with ID &quot;{id ?? ''}&quot;. Go back and pick one
            from Home.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{category.name}</Text>
        <Text style={styles.meta}>{categoryProducts.length} items available</Text>

        <View style={styles.grid}>
          {categoryProducts.map((product) => (
            <View key={product.id} style={styles.gridItem}>
              <ProductCard product={product} onAdd={handleAdd} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8F3',
  },
  content: {
    padding: 16,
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
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: 14,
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
