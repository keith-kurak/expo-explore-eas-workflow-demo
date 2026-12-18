import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TrailCard } from '@/components/trail-card';
import { Spacing } from '@/constants/theme';
import { trails, type Difficulty } from '@/data/trails';

const filters: ('All' | Difficulty)[] = ['All', 'Easy', 'Moderate', 'Hard'];

export default function TrailsScreen() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const visible = filter === 'All' ? trails : trails.filter((trail) => trail.difficulty === filter);

  return (
    <Screen>
      <View style={styles.filters}>
        {filters.map((option) => {
          const selected = option === filter;
          return (
            <Pressable key={option} onPress={() => setFilter(option)}>
              <ThemedView
                type={selected ? 'accent' : 'backgroundElement'}
                style={styles.chip}>
                <ThemedText type="small" themeColor={selected ? 'onAccent' : 'text'}>
                  {option}
                </ThemedText>
              </ThemedView>
            </Pressable>
          );
        })}
      </View>

      <ThemedText type="small" themeColor="textSecondary">
        {visible.length} trails
      </ThemedText>

      {visible.map((trail) => (
        <TrailCard key={trail.id} trail={trail} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  chip: {
    borderRadius: Spacing.five,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + Spacing.half,
  },
});
