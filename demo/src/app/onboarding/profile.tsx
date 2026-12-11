import React, { useState } from 'react';
import { Pressable, TextInput, View, useWindowDimensions } from 'react-native';
import { OnboardingStep } from '@/components/Onboarding';
import { Yard } from '@/components/Yard';
import { Body, Glass, Micro } from '@/components/ui';
import { Plot } from '@/lib/plants';
import { useSession } from '@/lib/session';
import { colors, fonts } from '@/lib/theme';

const HOUSES = ['#F1E6CF', '#F6D3D9', '#D6E6F5', '#E8E0F5', '#FCE7B8', '#D9EDD2', '#F3C9A8'];
const STARTER: Plot[] = [null, null, null, null, null, null, null, null];

// 1.3 Meet Sir Moss + paint your house + username
export default function Profile() {
  const { houseColor, setHouseColor } = useSession();
  const [name, setName] = useState('');
  const { width } = useWindowDimensions();
  const w = Math.min(width - 44, 476);
  return (
    <OnboardingStep
      step={2}
      kicker="Your yard"
      title="Meet"
      italic="Sir Moss."
      subtitle="He looks after your yard. Your plants only grow while you're touching grass. Paint your house and pick a username."
      next="/onboarding/permissions"
    >
      <Glass padded={false} style={{ borderRadius: 30 }}>
        <Yard width={w} plots={STARTER} houseColor={houseColor} health={0.6} />
      </Glass>
      <Micro style={{ marginTop: 6 }}>House color</Micro>
      <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
        {HOUSES.map((h) => (
          <Pressable key={h} onPress={() => setHouseColor(h)}>
            <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: h, borderWidth: 2.5, borderColor: houseColor === h ? colors.lime : 'transparent' }} />
          </Pressable>
        ))}
      </View>
      <Micro style={{ marginTop: 6 }}>Username</Micro>
      <Glass padded={false} style={{ paddingHorizontal: 16 }}>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="@yourname"
          placeholderTextColor={colors.textFaint}
          autoCapitalize="none"
          style={{ fontFamily: fonts.bodyMedium, fontSize: 17, color: colors.text, paddingVertical: 16 }}
        />
      </Glass>
      <Body size={12} color={colors.textFaint}>You start with 50 coins and 2 daisy seeds 🌼</Body>
    </OnboardingStep>
  );
}
