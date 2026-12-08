import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '@/theme/colors';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';

export default function RootLayout() {
    return (
        <AuthProvider>
            <StatusBar style="light" />
            <RootNavigator />
        </AuthProvider>
    );
}

function RootNavigator() {
    const { isLoggedIn } = useAuth();

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.background },
            }}
        >
            <Stack.Protected guard={isLoggedIn} redirectTo="/login">
                <Stack.Screen name="(tabs)" />
            </Stack.Protected>
            <Stack.Protected guard={!isLoggedIn} redirectTo="/">
                <Stack.Screen name="(auth)" />
            </Stack.Protected>
        </Stack>
    );
}
