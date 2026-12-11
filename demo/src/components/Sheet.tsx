import React from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { colors } from '@/lib/theme';

/** Bottom sheet over a blurred, dimmed backdrop. Tap outside to close. */
export function Sheet({ children, dismissable = true, light = false }: { children: React.ReactNode; dismissable?: boolean; light?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable style={StyleSheet.absoluteFill} onPress={() => dismissable && router.back()}>
        <BlurView intensity={25} tint="dark" blurMethod={Platform.OS === 'android' ? 'dimezisBlurViewSdk31Plus' : undefined} style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,11,7,0.55)' }]} />
      </Pressable>
      <View style={[styles.sheet, light && styles.light, { paddingBottom: insets.bottom + 20 }]}>
        <View style={[styles.handle, light && { backgroundColor: 'rgba(7,16,10,0.2)' }]} />
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 36,
    paddingHorizontal: 22,
    paddingTop: 12,
    gap: 14,
    backgroundColor: '#13241A',
    borderWidth: 1,
    borderColor: 'rgba(241,240,228,0.16)',
    width: '95%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  light: { backgroundColor: colors.paper, borderColor: 'rgba(255,255,255,0.8)' },
  handle: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: 'rgba(241,240,228,0.25)', marginBottom: 6 },
});
