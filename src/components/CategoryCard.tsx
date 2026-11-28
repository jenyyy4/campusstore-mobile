import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  // If the remote image fails (e.g. no network), show the first letter instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <Text style={styles.fallbackText}>{category.name.charAt(0)}</Text>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
            onError={() => setImageFailed(true)}
          />
        )}
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECE8DE',
  },
  cardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
  imageWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FFF4DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 52,
    height: 52,
  },
  fallbackText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E2A5A',
  },
  name: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2330',
    textAlign: 'center',
  },
});
