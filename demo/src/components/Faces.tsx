import React from 'react';
import { View } from 'react-native';
import { Avatar } from './ui';
import { colors } from '@/lib/theme';

/** Overlapping avatar stack. */
export function Faces({ people, size = 28 }: { people: { name: string; hue: string }[]; size?: number }) {
  return (
    <View style={{ flexDirection: 'row' }}>
      {people.map((p, i) => (
        <View key={p.name + i} style={{ marginLeft: i === 0 ? 0 : -size * 0.3, borderRadius: size, borderWidth: 2, borderColor: colors.forest }}>
          <Avatar name={p.name} hue={p.hue} size={size} />
        </View>
      ))}
    </View>
  );
}
