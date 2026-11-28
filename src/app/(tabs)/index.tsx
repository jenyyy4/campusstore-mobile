import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { BottomTabInset } from '@/constants/theme';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  // Controlled search input: the TextInput always shows `searchQuery`.
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const router = useRouter();

  // Navigate to the single dynamic category screen, passing the tapped category's id.
  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* HEADER: app identity + campus location */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>🎒</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View style={styles.locationTextBlock}>
            <Text style={styles.locationLabel}>Browsing near</Text>
            <Text style={styles.locationValue}>North Campus · Hostel Block C</Text>
          </View>
        </View>
      </View>

      {/* SEARCH (controlled) */}
      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#8A8F98"
            accessibilityLabel="Search campus essentials"
            returnKeyType="search"
            autoCorrect={false}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview}>
            Searching for: <Text style={styles.searchPreviewQuery}>{trimmedQuery}</Text>
          </Text>
        )}
      </View>

      {/* SCROLLABLE CONTENT */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Everything you need between lectures, labs and late-night study sessions —
            stationery, snacks, study gear, bottles and room essentials, all from the campus
            store.
          </Text>
        </View>

        {/* CATEGORY GRID: built from the categories array */}
        <View style={styles.grid}>
          {categories.map((category) => (
            <View key={category.id} style={styles.gridItem}>
              <CategoryCard category={category} onPress={handleCategoryPress} />
            </View>
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Store hours</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Mon – Sat</Text>
            <Text style={styles.infoValue}>8:00 AM – 10:00 PM</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Sunday</Text>
            <Text style={styles.infoValue}>10:00 AM – 6:00 PM</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Pick-up point</Text>
          <Text style={styles.infoBody}>
            Ground floor, Student Activity Centre — next to the library entrance.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1E2A5A',
  },

  // HEADER
  header: {
    backgroundColor: '#1E2A5A',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandBlock: {
    flex: 1,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 15,
    color: '#F5B841',
    marginTop: 2,
    fontWeight: '600',
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5B841',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  badgeText: {
    fontSize: 24,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: '#2C3A72',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  locationTextBlock: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: '#C7CDE6',
  },
  locationValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },

  // SEARCH
  searchSection: {
    backgroundColor: '#FAF8F3',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E0D8',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
  },
  searchIcon: {
    fontSize: 17,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1F2330',
    paddingVertical: 0,
  },
  clearButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#ECE8DE',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4A4F5C',
  },
  searchPreview: {
    marginTop: 10,
    fontSize: 14,
    color: '#4A4F5C',
  },
  searchPreviewQuery: {
    fontWeight: '700',
    color: '#1E2A5A',
  },

  // SCROLL
  scroll: {
    flex: 1,
    backgroundColor: '#FAF8F3',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: BottomTabInset + 24,
  },
  section: {
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2330',
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A4F5C',
    marginTop: 6,
  },

  // CATEGORY GRID (2 columns using flexWrap)
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  gridItem: {
    width: '48%',
    marginBottom: 14,
  },

  // INFO CARDS
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#ECE8DE',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E2A5A',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
    color: '#4A4F5C',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2330',
  },
  infoBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4F5C',
  },
});
