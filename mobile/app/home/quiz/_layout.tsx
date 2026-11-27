import { Button } from '@/components/Button';
import { View } from 'react-native';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
        <Stack.Screen name="index" options={{ headerShown: true, headerTitle: "Quiz" }} />
      </Stack>
  );
}
