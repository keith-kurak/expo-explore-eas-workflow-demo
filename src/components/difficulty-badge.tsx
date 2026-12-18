import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { Difficulty } from '@/data/trails';

const badgeColors: Record<Difficulty, string> = {
  Easy: '#2F7D5B',
  Moderate: '#B7791F',
  Hard: '#B4532A',
};

/** A soft, tinted pill: the difficulty color at low opacity, with the label in the full color. */
export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const color = badgeColors[difficulty];
  return (
    <View style={[styles.badge, { backgroundColor: `${color}26` }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <ThemedText type="smallBold" style={[styles.label, { color }]}>
        {difficulty}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    borderRadius: Spacing.five,
    paddingHorizontal: Spacing.two + Spacing.one,
    paddingVertical: Spacing.half,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
  },
});
