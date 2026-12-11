import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { Icon } from './Icon';
import { colors } from '@/lib/theme';

export function Toggle({ on }: { on: boolean }) {
  return (
    <View style={{ width: 46, height: 28, borderRadius: 14, padding: 3, backgroundColor: on ? colors.lime : 'rgba(241,240,228,0.15)' }}>
      <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: on ? colors.ink : colors.cream, transform: [{ translateX: on ? 18 : 0 }] }} />
    </View>
  );
}

export function Pulse({ done, size = 150 }: { done?: boolean; size?: number }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.timing(t, { toValue: 1, duration: 1800, easing: Easing.out(Easing.quad), useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [t]);
  const offsets = useRef([0, 0.33, 0.66].map((d) => Animated.modulo(Animated.add(t, new Animated.Value(d)), 1))).current;
  const ring = (i: number) => {
    const v = offsets[i];
    return {
      opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] }),
      transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1.3] }) }],
    };
  };
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {!done && [0, 1, 2].map((d) => (
        <Animated.View key={d} style={[{ position: 'absolute', width: size, height: size, borderRadius: size, borderWidth: 1.5, borderColor: colors.lime }, ring(d)]} />
      ))}
      <View style={{ width: size * 0.5, height: size * 0.5, borderRadius: size, backgroundColor: done ? colors.lime : 'rgba(221,245,126,0.12)', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={done ? 'check' : 'nfc'} size={size * 0.22} color={done ? colors.ink : colors.lime} stroke={2} />
      </View>
    </View>
  );
}
