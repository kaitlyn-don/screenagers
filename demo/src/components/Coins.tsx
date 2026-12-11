import React from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Num } from './ui';


export function CoinIcon({ size = 18 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size }}>
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} fill="#F3C64B" />
      <Circle cx={12} cy={12} r={7.5} fill="#F8D66E" stroke="#D9A933" strokeWidth={1} />
      <Path d="M12 16.5v-5.5M12 11c0-2 1.4-3.2 3.4-3.2 0 2-1.4 3.2-3.4 3.2ZM12 12.6c0-1.6-1.2-2.6-2.9-2.6 0 1.6 1.2 2.6 2.9 2.6Z" stroke="#9C7416" strokeWidth={1.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
    </View>
  );
}

/** Coin balance pill. */
export function CoinPill({ amount, onPress }: { amount: number; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 6, paddingRight: 12, paddingVertical: 5, borderRadius: 99, backgroundColor: 'rgba(243,198,75,0.14)', borderWidth: 1, borderColor: 'rgba(243,198,75,0.4)' }}>
        <CoinIcon size={18} />
        <Num size={14} color="#F8D66E">{amount}</Num>
      </View>
    </Pressable>
  );
}

export const coinColor = '#F8D66E';
