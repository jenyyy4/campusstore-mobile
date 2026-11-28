import { useRouter } from 'expo-router';
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';
import { categories } from '@/data/categories';
import { heroImage, kits, tips, type Kit } from '@/data/explore';

export default function ExploreScreen() {
  const router = useRouter();

  // Each kit opens the category it belongs to (same dynamic route as Home).
  const openKit = (kit: Kit) => {
    router.push({ pathname: '/category/[id]', params: { id: kit.categoryId } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* HERO BANNER */}
        <ImageBackground
          source={{ uri: heroImage }}
          style={styles.hero}
          imageStyle={styles.heroImage}
          resizeMode="cover">
          <View style={styles.heroOverlay}>
            <Text style={styles.heroEyebrow}>EXPLORE</Text>
            <Text style={styles.heroTitle}>Campus life, sorted.</Text>
            <Text style={styles.heroBody}>
              Ready-made kits and tips for every week of the semester.
            </Text>
          </View>
        </ImageBackground>

        {/* KITS: horizontal carousel */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ready-made kits</Text>
          <Text style={styles.sectionHint}>Swipe →</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.kitRow}>
          {kits.map((kit) => {
            const category = categories.find((item) => item.id === kit.categoryId);
            return (
              <Pressable
                key={kit.id}
                onPress={() => openKit(kit)}
                style={({ pressed }) => [styles.kitCard, pressed && styles.pressed]}
                accessibilityRole="button"
                accessibilityLabel={`Open ${kit.title}`}>
                <Image
                  source={{ uri: kit.image }}
                  style={styles.kitImage}
                  resizeMode="cover"
                  accessibilityIgnoresInvertColors
                />
                <View style={styles.kitBody}>
                  <Text style={styles.kitTitle}>{kit.title}</Text>
                  {kit.items.map((item) => (
                    <Text key={item} style={styles.kitItem}>
                      • {item}
                    </Text>
                  ))}
                  <Text style={styles.kitLink}>Shop {category?.name ?? 'now'} →</Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* TIPS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Campus tips</Text>
        </View>
        {tips.map((tip) => (
          <View key={tip.id} style={styles.tipCard}>
            <View style={styles.tipIcon}>
              <Text style={styles.tipIconText}>{tip.icon}</Text>
            </View>
            <View style={styles.tipText}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipBody}>{tip.body}</Text>
            </View>
          </View>
        ))}

        {/* HELP */}
        <View style={styles.helpCard}>
          <Text style={styles.helpTitle}>Can&apos;t find something?</Text>
          <Text style={styles.helpBody}>
            Ask at the Main Store counter. We take requests for new items every Friday.
          </Text>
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
    padding: 20,
    paddingBottom: BottomTabInset + 32,
  },
  pressed: {
    opacity: 0.8,
  },

  // HERO
  hero: {
    height: 210,
    justifyContent: 'flex-end',
  },
  heroImage: {
    borderRadius: 20,
  },
  heroOverlay: {
    backgroundColor: 'rgba(20, 28, 64, 0.62)',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    padding: 16,
  },
  heroEyebrow: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#F5B841',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  heroBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#E4E8F7',
    marginTop: 4,
  },

  // SECTIONS
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 26,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#1F2330',
  },
  sectionHint: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8A8F98',
  },

  // KITS
  kitRow: {
    paddingRight: 20,
    gap: 14,
  },
  kitCard: {
    width: 220,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECE8DE',
  },
  kitImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#EEE9DD',
  },
  kitBody: {
    padding: 14,
  },
  kitTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E2A5A',
    marginBottom: 6,
  },
  kitItem: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4A4F5C',
  },
  kitLink: {
    fontSize: 13,
    fontWeight: '800',
    color: '#C98A0B',
    marginTop: 10,
  },

  // TIPS
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ECE8DE',
  },
  tipIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFF4DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tipIconText: {
    fontSize: 22,
  },
  tipText: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2330',
  },
  tipBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4F5C',
    marginTop: 2,
  },

  // HELP
  helpCard: {
    backgroundColor: '#1E2A5A',
    borderRadius: 16,
    padding: 18,
    marginTop: 8,
  },
  helpTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  helpBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#C7CDE6',
    marginTop: 4,
  },
});
