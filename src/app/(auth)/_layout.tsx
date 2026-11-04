import { Stack } from 'expo-router';

import { colors } from '@/theme/colors';

// Layout du groupe (auth) : une pile de navigation pour les écrans
// accessibles hors connexion (login, register, mot de passe oublié…).
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    />
  );
}
