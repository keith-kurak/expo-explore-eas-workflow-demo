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
            <ThemedText type="smallBold" numberOfLines={1}>
              {trail.name}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
              {trail.region}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {trail.distanceKm} km · {formatDuration(trail.durationMin)}
            </ThemedText>
          </View>
          <DifficultyBadge difficulty={trail.difficulty} />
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
    gap: Spacing.half,
  },
  pressed: {
    opacity: 0.7,
  },
});
