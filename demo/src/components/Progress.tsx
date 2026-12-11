import React from 'react';
import { View } from 'react-native';
import { colors } from '@/lib/theme';

export function Progress({ value, height = 6 }: { value: number; height?: number }) {
  return (
    <View style={{ height, borderRadius: height, backgroundColor: 'rgba(241,240,228,0.1)', overflow: 'hidden' }}>
      <View style={{ width: `${Math.min(100, value * 100)}%`, height, borderRadius: height, backgroundColor: colors.lime }} />
    </View>
  );
}
