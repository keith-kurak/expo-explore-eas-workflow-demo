import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { TrailCard } from '@/components/trail-card';
import { Spacing } from '@/constants/theme';
import { getTrail, savedTrailIds } from '@/data/trails';

export default function SavedScreen() {
  const saved = savedTrailIds.map((id) => getTrail(id)!);

  return (
    <Screen>
      <View style={styles.header}>
        <ThemedText type="subtitle">Saved</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Trails you want to hike next.
        </ThemedText>
      </View>

      {saved.map((trail) => (
        <TrailCard key={trail.id} trail={trail} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.half,
  },
});
