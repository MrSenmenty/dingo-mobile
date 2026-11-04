import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { colors } from '@/theme/colors';

type IconName = ComponentProps<typeof Ionicons>['name'];

// La barre d'onglets fournit une ColorValue (qui peut être null ou un nombre),
// alors que Ionicons n'accepte qu'une chaîne : on ne transmet que les chaînes.
function tabIcon(name: IconName) {
  return ({ color, size }: { color: ColorValue; size: number }) => (
    <Ionicons name={name} size={size} color={typeof color === 'string' ? color : undefined} />
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: tabIcon('home'),
        }}
      />
        <Tabs.Screen
            name="ranking"
            options={{
                title: 'Ranking',
                tabBarIcon: tabIcon('trophy'),
            }}
        />
      <Tabs.Screen
        name="climb"
        options={{
          title: 'Climb',
          tabBarIcon: tabIcon('trending-up'),
        }}
      />
        <Tabs.Screen
            name="stats"
            options={{
                title: 'Stats',
                tabBarIcon: tabIcon('shield'),
            }}
        />
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: tabIcon('person'),
        }}
      />
    </Tabs>
  );
}
