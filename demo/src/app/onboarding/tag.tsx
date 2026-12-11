import React, { useState } from 'react';
import { Pulse } from '@/components/Extras';
import { OnboardingStep } from '@/components/Onboarding';
import { Body, Glass, Micro } from '@/components/ui';
import { colors } from '@/lib/theme';
import { router } from 'expo-router';

// 1.6 Pair your tag
export default function Tag() {
  const [paired, setPaired] = useState(false);
  return (
    <OnboardingStep
      step={5}
      kicker="Your tag"
      title="Pair your"
      italic="grass tag."
      subtitle="Stick it somewhere away from your bed or desk. Tapping it is the only way back inside."
      cta={paired ? 'Continue' : 'Tap to scan (demo)'}
      onNext={() => (paired ? router.push('/onboarding/group') : setPaired(true))}
      secondary="I'll pair it later"
      onSecondary={() => router.push('/onboarding/group')}
    >
      <Glass style={{ alignItems: 'center', paddingVertical: 34, gap: 16 }}>
        <Pulse done={paired} />
        <Body color={colors.text} weight="semi">{paired ? 'Tag paired 🌱' : 'Hold your phone near the tag'}</Body>
        <Micro>{paired ? 'Tag · 04:A2:9F:31' : 'Waiting for tag…'}</Micro>
      </Glass>
    </OnboardingStep>
  );
}
