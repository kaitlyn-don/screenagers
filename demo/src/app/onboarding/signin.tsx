import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { OnboardingStep } from '@/components/Onboarding';
import { Icon } from '@/components/Icon';
import { Body, Button } from '@/components/ui';
import { colors } from '@/lib/theme';

// 1.2 Sign in
export default function SignIn() {
  const next = () => router.push('/onboarding/profile');
  return (
    <OnboardingStep step={1} kicker="Account" title="Make yourself" italic="at home." subtitle="So your groups know it's you out there." cta="Continue with Apple" onNext={next}>
      <View style={{ gap: 10 }}>
        <Button kind="glass" label="Continue with Google" icon={<Icon name="google" size={18} />} onPress={next} />
        <Button kind="glass" label="Continue with email" icon={<Icon name="mail" size={18} />} onPress={next} />
        <Body size={12} color={colors.textFaint} center style={{ marginTop: 8 }}>
          13+ only · We never see what you do on your phone, only how long you touched grass.
        </Body>
      </View>
    </OnboardingStep>
  );
}
