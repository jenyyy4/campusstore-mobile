import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const router = useRouter();

  // Typed route param: /category/2 → id === '2'
  const { id } = useLocalSearchParams<{ id: string }>();

  // find → one Category (or undefined); filter → all Products of that category.
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Placeholder only: there is no cart state in this project.
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is coming soon!`);
  };

  // 1) INVALID ID → "Category not found" (different from an empty category)
  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>🧭</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            There is no category with ID &quot;{id ?? ''}&quot;. It may have been removed or the
            link is wrong.
          </Text>
          <Pressable
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home">
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // 2) VALID ID → two-column FlatList (empty categories use ListEmptyComponent)
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.column}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}{' '}
              available
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📦</Text>
            <Text style={styles.emptyTitle}>No products yet</Text>
            <Text style={styles.emptyBody}>
              {category.name} is a real category, but the shelves are empty right now. Check back
              after the next restock!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8F3',
  },

  // LIST
  listContent: {
    paddingVertical: 16,
    paddingHorizontal: 10,
    flexGrow: 1,
  },
  row: {
    alignItems: 'stretch', // cards in the same row get equal height
  },
  column: {
    flex: 1, // each column takes exactly half the row…
    maxWidth: '50%', // …even when the last row has a single card
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  header: {
    marginBottom: 16,
    paddingHorizontal: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F2330',
  },
  count: {
    fontSize: 14,
    color: '#6B7080',
    marginTop: 4,
  },

  // EMPTY (valid category, zero products)
  empty: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECE8DE',
    borderStyle: 'dashed',
    padding: 24,
    marginTop: 8,
    marginHorizontal: 6,
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E2A5A',
    marginTop: 8,
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4F5C',
    textAlign: 'center',
    marginTop: 6,
  },

  // NOT FOUND (invalid id)
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#FDF1F0',
  },
  notFoundEmoji: {
    fontSize: 52,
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
  backButton: {
    marginTop: 20,
    backgroundColor: '#1E2A5A',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButtonPressed: {
    opacity: 0.8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
