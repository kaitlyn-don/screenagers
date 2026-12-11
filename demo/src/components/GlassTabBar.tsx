import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Icon, IconName } from './Icon';
import { colors, fonts } from '@/lib/theme';

const META: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Home', icon: 'sprout' },
  lawn: { label: 'Lawn', icon: 'lawn' },
  groups: { label: 'Groups', icon: 'groups' },
  you: { label: 'You', icon: 'you' },
};

/** Floating liquid-glass pill tab bar. */
export function GlassTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View pointerEvents="box-none" style={[styles.wrap, { bottom: Math.max(insets.bottom, 14) }]}>
      <View style={styles.pill}>
        <BlurView intensity={40} tint="dark" blurMethod={Platform.OS === 'android' ? 'dimezisBlurViewSdk31Plus' : undefined} style={StyleSheet.absoluteFill} />
        <LinearGradient colors={['rgba(255,255,255,0.16)', 'rgba(255,255,255,0.03)']} style={StyleSheet.absoluteFill} />
        {state.routes.map((route, i) => {
          const meta = META[route.name];
          if (!meta) return null;
          const focused = state.index === i;
          return (
            <Pressable
              key={route.key}
              onPress={() => {
                const e = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!focused && !e.defaultPrevented) navigateToTab(route.key);
              }}
              style={styles.item}
            >
              {focused && (
                <View style={styles.activeBubble}>
                  <LinearGradient colors={['rgba(221,245,126,0.28)', 'rgba(221,245,126,0.08)']} style={StyleSheet.absoluteFill} />
                </View>
              )}
              <Icon name={meta.icon} size={22} color={focused ? colors.lime : colors.textDim} />
              <Text style={[styles.label, { color: focused ? colors.lime : colors.textDim }]}>{meta.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  pill: {
    flexDirection: 'row',
    width: '90%',
    maxWidth: 420,
    padding: 6,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(20,34,24,0.45)',
    borderWidth: 1,
    borderColor: 'rgba(241,240,228,0.22)',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 9, gap: 3 },
  activeBubble: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(221,245,126,0.35)',
  },
  label: { fontFamily: fonts.bodyMedium, fontSize: 11, letterSpacing: 0.2 },
});
