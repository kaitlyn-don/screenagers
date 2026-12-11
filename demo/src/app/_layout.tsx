import React from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Fraunces_300Light, Fraunces_300Light_Italic, Fraunces_400Regular } from '@expo-google-fonts/fraunces';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { SpaceGrotesk_400Regular, SpaceGrotesk_500Medium } from '@expo-google-fonts/space-grotesk';
import { SessionProvider } from '@/lib/session';
import { colors } from '@/lib/theme';

export default function RootLayout() {
  const [loaded] = useFonts({
    Fraunces_300Light,
    Fraunces_300Light_Italic,
    Fraunces_400Regular,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
  });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: colors.ink }} />;

  const sheet = { presentation: 'transparentModal' as const, animation: 'fade' as const };
  return (
    <SessionProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.ink } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="scan" options={sheet} />
        <Stack.Screen name="summary" options={sheet} />
        <Stack.Screen name="emergency" options={sheet} />
        <Stack.Screen name="join" options={sheet} />
        <Stack.Screen name="plot" options={sheet} />
        <Stack.Screen name="shield" options={{ presentation: 'fullScreenModal', animation: 'fade' }} />
      </Stack>
    </SessionProvider>
  );
}
