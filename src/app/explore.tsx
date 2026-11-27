import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

const tips: { id: string; title: string; body: string }[] = [
  {
    id: 'exam-week',
    title: 'Exam week kit',
    body: 'Stock up on highlighters, sticky notes and a refillable bottle before the rush.',
  },
  {
    id: 'hostel',
    title: 'New to the hostel?',
    body: 'Room essentials like extension boards and desk lamps are kept near the counter.',
  },
  {
    id: 'labs',
    title: 'Lab days',
    body: 'Lab coats, graph books and calculators are available in the study-gear aisle.',
  },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>Campus tips from the CampusStore team</Text>

        {tips.map((tip) => (
          <View key={tip.id} style={styles.card}>
            <Text style={styles.cardTitle}>{tip.title}</Text>
            <Text style={styles.cardBody}>{tip.body}</Text>
          </View>
        ))}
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
    paddingBottom: BottomTabInset + 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E2A5A',
  },
  subtitle: {
    fontSize: 15,
    color: '#4A4F5C',
    marginTop: 4,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F5B841',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2330',
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4F5C',
    marginTop: 4,
  },
});
