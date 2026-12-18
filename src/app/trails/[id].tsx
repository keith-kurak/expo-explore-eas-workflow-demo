import { useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { DifficultyBadge } from '@/components/difficulty-badge';
import { Screen } from '@/components/screen';
import { StatTile } from '@/components/stat-tile';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { formatDuration, getTrail, savedTrailIds } from '@/data/trails';
import { useTheme } from '@/hooks/use-theme';

export default function TrailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const trail = getTrail(id);
  const theme = useTheme();
  const [saved, setSaved] = useState(savedTrailIds.includes(id));

  if (!trail) {
    return (
      <Screen>
        <ThemedText type="subtitle">Trail not found</ThemedText>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={[styles.hero, { backgroundColor: trail.color }]}>
        <SymbolView name={trail.symbol} tintColor="#ffffff" size={56} />
      </View>

      <View style={styles.titleRow}>
        <View style={styles.title}>
          <ThemedText type="subtitle">{trail.name}</ThemedText>
          <ThemedText themeColor="textSecondary">
            {trail.region} · ★ {trail.rating.toFixed(1)}
          </ThemedText>
        </View>
        <DifficultyBadge difficulty={trail.difficulty} />
      </View>

      <View style={styles.stats}>
        <StatTile value={`${trail.distanceKm}`} label="km" />
        <StatTile value={`${trail.elevationM}`} label="m gain" />
        <StatTile value={formatDuration(trail.durationMin)} label="time" />
      </View>

      <ThemedText>{trail.summary}</ThemedText>

      <ThemedView type="backgroundElement" style={styles.highlights}>
        <ThemedText type="smallBold">Highlights</ThemedText>
        {trail.highlights.map((highlight) => (
          <View key={highlight} style={styles.highlight}>
            <SymbolView name="checkmark.circle.fill" tintColor={theme.accent} size={18} />
            <ThemedText type="small">{highlight}</ThemedText>
          </View>
        ))}
      </ThemedView>

      <Pressable onPress={() => setSaved((value) => !value)}>
        <ThemedView type={saved ? 'backgroundSelected' : 'accent'} style={styles.button}>
          <SymbolView
            name={saved ? 'bookmark.fill' : 'bookmark'}
            tintColor={saved ? theme.text : theme.onAccent}
            size={18}
          />
          <ThemedText type="smallBold" themeColor={saved ? 'text' : 'onAccent'}>
            {saved ? 'Saved' : 'Save trail'}
          </ThemedText>
        </ThemedView>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 160,
    borderRadius: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
  },
  title: {
    flex: 1,
    gap: Spacing.half,
  },
  stats: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  highlights: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  highlight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
  },
});
