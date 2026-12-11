import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { G, Path } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { Buddy } from '@/components/Buddy';
import { Body, Button, Display, Micro } from '@/components/ui';
import { useNow, useSession } from '@/lib/session';
import { colors, formatShort } from '@/lib/theme';

// The block screen people see when they open a blocked app (frosted-glass leaves)
export default function Shield() {
  const insets = useSafeAreaInsets();
  const { startedAt } = useSession();
  const now = useNow();
  const secs = startedAt ? (now - startedAt) / 1000 : 1 * 3600 + 42 * 60;
  const ink = colors.ink;
  return (
    <View style={{ flex: 1, backgroundColor: '#D5DECF' }}>
      <LinearGradient colors={['#E4EADF', '#C7D3BF', '#AFC0A6']} style={StyleSheet.absoluteFill} />
      <Leaves />
      <BlurView intensity={55} tint="light" blurMethod={Platform.OS === 'android' ? 'dimezisBlurViewSdk31Plus' : undefined} style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: Platform.OS === 'android' ? 'rgba(220,228,214,0.6)' : 'rgba(255,255,255,0.12)' }]} />

      <View style={{ paddingTop: insets.top + 14, paddingHorizontal: 22, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Micro color={ink}>Grassy</Micro>
        <Micro color={ink}>Instagram · paused</Micro>
      </View>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, gap: 10 }}>
        <Buddy size={160} growth={0.7} />
        <Display size={46} color={ink} center>
          you're touching
        </Display>
        <Display size={46} color={ink} center italic>
          grass rn.
        </Display>
        <Body center color="rgba(7,16,10,0.65)" style={{ marginTop: 6 }}>
          {formatShort(secs)} in. Maya's out there too. Instagram will still be here later.
        </Body>
      </View>

      <View style={{ paddingHorizontal: 22, paddingBottom: insets.bottom + 18, gap: 6, maxWidth: 520, width: '100%', alignSelf: 'center' }}>
        <Button kind="light" label="Close app" onPress={() => router.back()} style={{ shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 12 }} />
        <Micro center color="rgba(7,16,10,0.5)" size={10}>Demo · this is what blocked apps show</Micro>
      </View>
    </View>
  );
}

/** Big monstera-ish leaves that get frosted by the blur above. */
function Leaves() {
  const leaf = 'M50 95 C 18 80, 4 52, 14 26 C 22 8, 44 2, 50 14 C 56 2, 78 8, 86 26 C 96 52, 82 80, 50 95 Z';
  const cuts = 'M50 18 L50 92 M50 40 L22 30 M50 54 L14 52 M50 68 L24 76 M50 40 L78 30 M50 54 L86 52 M50 68 L76 76';
  return (
    <Svg width="100%" height="100%" viewBox="0 0 100 200" preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill}>
      <G transform="translate(-30 20) rotate(-25 50 50) scale(1.1)">
        <Path d={leaf} fill="#2F5B2B" />
        <Path d={cuts} stroke="#C7D3BF" strokeWidth={3.5} strokeLinecap="round" />
      </G>
      <G transform="translate(48 95) rotate(30 50 50) scale(0.9)">
        <Path d={leaf} fill="#3E6E33" />
        <Path d={cuts} stroke="#BFCDB7" strokeWidth={3.5} strokeLinecap="round" />
      </G>
      <G transform="translate(10 140) rotate(-10 50 50) scale(0.7)" opacity={0.8}>
        <Path d={leaf} fill="#284E25" />
        <Path d={cuts} stroke="#B3C4AA" strokeWidth={3.5} strokeLinecap="round" />
      </G>
    </Svg>
  );
}
