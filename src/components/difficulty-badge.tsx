import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { Difficulty } from '@/data/trails';

const badgeColors: Record<Difficulty, string> = {
  Easy: '#2F7D5B',
  Moderate: '#B7791F',
  Hard: '#B4532A',
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <View style={[styles.badge, { backgroundColor: badgeColors[difficulty] }]}>
      <ThemedText type="smallBold" style={styles.label}>
        {difficulty}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: Spacing.five,
    paddingHorizontal: Spacing.two + Spacing.one,
    paddingVertical: Spacing.half,
  },
  label: {
    color: '#ffffff',
    fontSize: 12,
    lineHeight: 16,
  },
});
