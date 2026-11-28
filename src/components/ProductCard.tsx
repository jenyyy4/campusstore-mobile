import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  // If the remote image fails (e.g. no network), show a simple placeholder instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <Text style={styles.fallbackText}>No image</Text>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="contain"
            accessibilityLabel={product.name}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          onPress={() => onAdd(product)}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ECE8DE',
  },
  imageWrapper: {
    height: 110,
    borderRadius: 12,
    backgroundColor: '#FFF4DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
  },
  fallbackText: {
    fontSize: 13,
    color: '#6B7080',
  },
  name: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2330',
    minHeight: 38, // room for 2 lines so cards in a row line up
  },
  quantity: {
    marginTop: 2,
    fontSize: 12,
    color: '#6B7080',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E2A5A',
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: '#1E2A5A',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
  },
  addButtonPressed: {
    backgroundColor: '#E8EBF7',
  },
  addText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E2A5A',
  },
});
