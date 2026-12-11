import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { OnboardingStep } from '@/components/Onboarding';
import { Icon } from '@/components/Icon';
import { Body, Button, Glass, Micro } from '@/components/ui';
import { colors, fonts } from '@/lib/theme';

// 1.7 Join or create a group
export default function Group() {
  const [code, setCode] = useState('');
  const done = () => router.replace('/(tabs)');
  return (
    <OnboardingStep step={6} kicker="Your people" title="Find your" italic="lawn." subtitle="Groups are invite-only. Got a code from a friend?" cta="Join group" onNext={done} secondary="Skip for now" onSecondary={done}>
      <Glass padded={false} style={{ paddingHorizontal: 16 }}>
        <TextInput
          value={code}
          onChangeText={(t) => setCode(t.toUpperCase())}
          placeholder="MOSS-42"
          placeholderTextColor={colors.textFaint}
          autoCapitalize="characters"
          style={{ fontFamily: fonts.monoMedium, fontSize: 26, letterSpacing: 4, color: colors.lime, paddingVertical: 18, textAlign: 'center' }}
        />
      </Glass>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 6 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.hairline }} />
        <Micro>or</Micro>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.hairline }} />
      </View>
      <Button kind="glass" label="Start a new group" icon={<Icon name="plus" size={18} />} onPress={done} />
      <Body size={12} center color={colors.textFaint}>You'll get a code and link to send your friends.</Body>
    </OnboardingStep>
  );
}
