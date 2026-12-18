import { Stack } from 'expo-router';

export default function TrailsLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Trails', headerLargeTitle: true }} />
      <Stack.Screen name="[id]" options={{ title: '', headerBackTitle: 'Trails' }} />
    </Stack>
  );
}
