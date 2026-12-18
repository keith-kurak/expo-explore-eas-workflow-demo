import { SymbolView, type SFSymbol } from 'expo-symbols';
import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import { Screen } from '@/components/screen';
import { StatTile } from '@/components/stat-tile';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ProfileScreen() {
  const theme = useTheme();
  const [alerts, setAlerts] = useState(true);

  return (
    <Screen>
      <View style={styles.identity}>
        <ThemedView type="accent" style={styles.avatar}>
          <ThemedText type="subtitle" themeColor="onAccent">
            AR
          </ThemedText>
        </ThemedView>
        <ThemedText type="subtitle">Alex Rivera</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Hiking since 2019
        </ThemedText>
      </View>

      <View style={styles.stats}>
        <StatTile value="42" label="trails" />
        <StatTile value="386" label="km" />
        <StatTile value="12" label="badges" />
      </View>

      <ThemedView type="backgroundElement" style={styles.list}>
        <SettingRow symbol="ruler" label="Units" value="Metric" />
        <View style={[styles.separator, { backgroundColor: theme.separator }]} />
        <SettingRow symbol="circle.lefthalf.filled" label="Appearance" value="System" />
        <View style={[styles.separator, { backgroundColor: theme.separator }]} />
        <SettingRow symbol="bell" label="Trail alerts">
          <Switch value={alerts} onValueChange={setAlerts} trackColor={{ true: theme.accent }} />
        </SettingRow>
      </ThemedView>
    </Screen>
  );
}

function SettingRow({
  symbol,
  label,
  value,
  children,
}: {
  symbol: SFSymbol;
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <SymbolView name={symbol} tintColor={theme.accent} size={20} />
      <ThemedText style={styles.rowLabel}>{label}</ThemedText>
      {value && <ThemedText themeColor="textSecondary">{value}</ThemedText>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  identity: {
    alignItems: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.three,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  stats: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  list: {
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    minHeight: 52,
  },
  rowLabel: {
    flex: 1,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 20 + Spacing.three,
  },
});
