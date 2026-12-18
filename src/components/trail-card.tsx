import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { DifficultyBadge } from '@/components/difficulty-badge';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { formatDuration, type Trail } from '@/data/trails';

export function TrailCard({ trail }: { trail: Trail }) {
  return (
    <Link href={{ pathname: '/trails/[id]', params: { id: trail.id } }} asChild>
      <Pressable style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={[styles.thumbnail, { backgroundColor: trail.color }]}>
            <SymbolView name={trail.symbol} tintColor="#ffffff" size={24} />
          </View>
          <View style={styles.body}>
            <View style={styles.titleRow}>
              <ThemedText type="smallBold" numberOfLines={1} style={styles.name}>
                {trail.name}
              </ThemedText>
              <ThemedText type="smallBold">★ {trail.rating.toFixed(1)}</ThemedText>
            </View>
            <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
              {trail.region} · {trail.distanceKm} km · {formatDuration(trail.durationMin)}
            </ThemedText>
            <DifficultyBadge difficulty={trail.difficulty} />
          </View>
        </ThemedView>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: Spacing.two + Spacing.one,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: Spacing.one,
    alignItems: 'flex-start',
  },
  titleRow: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    gap: Spacing.two,
  },
  name: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
});
