import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Backdrop } from '@/components/Backdrop';
import { Buddy } from '@/components/Buddy';
import { Body, Button, Display, Micro } from '@/components/ui';
import { colors } from '@/lib/theme';

// 1.1 Welcome
export default function Welcome() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const word = Math.min(width * 0.26, 120);
  return (
    <View style={{ flex: 1, backgroundColor: colors.ink }}>
      <Backdrop variant="forest" hill />
      <View style={[styles.corners, { paddingTop: insets.top + 10 }]}>
        <Micro color={colors.text}>{'Screen-time\nclub'}</Micro>
        <Micro color={colors.text}>2026</Micro>
        <Micro color={colors.text}>Demo v0.1</Micro>
      </View>

      <View style={styles.hero}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
          <Display size={word} color={colors.cream}>gr</Display>
          <Display size={word} italic color={colors.lime}>a</Display>
          <Display size={word} color={colors.cream}>ssy</Display>
        </View>
        <Micro color={colors.cream} size={12} style={{ marginTop: 6 }}>
          go touch grass · together
        </Micro>
      </View>

      <View style={styles.buddy}>
        <Buddy size={150} growth={0.7} glow />
      </View>

      <View style={[styles.bottom, { paddingBottom: insets.bottom + 18 }]}>
        <Body color={colors.cream} size={14} style={{ maxWidth: 300 }}>
          Tap your tag. Your apps go quiet and your garden grows. Touch grass the most this week and you're the Moss Boss.
        </Body>
        <Button label="Get started" onPress={() => router.push('/onboarding/signin')} />
        <Button label="Skip to the app (demo)" kind="ghost" small onPress={() => router.replace('/(tabs)')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  corners: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 22 },
  hero: { marginTop: '22%', alignItems: 'center' },
  buddy: { position: 'absolute', alignSelf: 'center', bottom: '30%' },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 22, gap: 10, maxWidth: 520, alignSelf: 'center', width: '100%' },
});
