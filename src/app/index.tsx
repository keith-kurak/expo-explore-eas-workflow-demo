import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { DifficultyBadge } from '@/components/difficulty-badge';
import { Screen } from '@/components/screen';
import { StatTile } from '@/components/stat-tile';
import { ThemedText } from '@/components/themed-text';
import { TrailCard } from '@/components/trail-card';
import { Spacing } from '@/constants/theme';
import { featuredTrailId, formatDuration, getTrail, trails } from '@/data/trails';

export default function TodayScreen() {
  const featured = getTrail(featuredTrailId)!;
  const nearby = trails.filter((trail) => trail.id !== featured.id).slice(0, 3);

  return (
    <Screen>
      <View style={styles.header}>
        <ThemedText type="small" themeColor="textSecondary">
          Trailmark
        </ThemedText>
        <ThemedText type="subtitle">Ready for a hike?</ThemedText>
      </View>

      <Link href={{ pathname: '/trails/[id]', params: { id: featured.id } }} asChild>
        <Pressable style={({ pressed }) => pressed && styles.pressed}>
          <View style={[styles.featured, { backgroundColor: featured.color }]}>
            <View style={styles.featuredTop}>
              <ThemedText type="smallBold" style={styles.onColor}>
                TRAIL OF THE DAY
              </ThemedText>
              <SymbolView name={featured.symbol} tintColor="#ffffff" size={28} />
            </View>
            <ThemedText type="subtitle" style={styles.onColor}>
              {featured.name}
            </ThemedText>
            <View style={styles.featuredMeta}>
              <ThemedText type="small" style={styles.onColor}>
                {featured.distanceKm} km · {formatDuration(featured.durationMin)}
              </ThemedText>
              <DifficultyBadge difficulty={featured.difficulty} />
            </View>
          </View>
        </Pressable>
      </Link>

      <ThemedText type="smallBold">This week</ThemedText>
      <View style={styles.stats}>
        <StatTile value="18.2" label="km hiked" />
        <StatTile value="3" label="trails" />
        <StatTile value="910" label="m climbed" />
      </View>

      <ThemedText type="smallBold">Nearby</ThemedText>
      {nearby.map((trail) => (
        <TrailCard key={trail.id} trail={trail} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.half,
  },
  featured: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  featuredTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  onColor: {
    color: '#ffffff',
  },
  stats: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.8,
  },
});
