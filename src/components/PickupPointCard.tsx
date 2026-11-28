import { Image, StyleSheet, Text, View } from 'react-native';

import type { PickupPoint } from '@/data/pickupPoints';

type PickupPointCardProps = {
  point: PickupPoint;
};

export default function PickupPointCard({ point }: PickupPointCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: point.image }}
        style={styles.image}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{point.note}</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.name}>{point.name}</Text>

        <View style={styles.row}>
          <Text style={styles.rowIcon}>📍</Text>
          <Text style={styles.rowText}>{point.location}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowIcon}>🕒</Text>
          <Text style={styles.rowText}>{point.hours}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECE8DE',
    marginBottom: 16,
    shadowColor: '#1E2A5A',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#EEE9DD',
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#F5B841',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1E2A5A',
  },
  body: {
    padding: 16,
  },
  name: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1E2A5A',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
  },
  rowIcon: {
    fontSize: 15,
    width: 24,
  },
  rowText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4F5C',
  },
});
