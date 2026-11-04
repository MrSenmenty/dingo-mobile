import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/theme/colors';

const isLoggedIn = false; // todo utilisation d'un service ou quoi si ça existe ??
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
          <Stack.Protected guard={isLoggedIn}>
              <Stack.Screen name="(tabs)" />
          </Stack.Protected>
          <Stack.Protected guard={!isLoggedIn}>
              <Stack.Screen name="login" />
              <Stack.Screen name="register" />
          </Stack.Protected>
      </Stack>
    </>
  );
}
