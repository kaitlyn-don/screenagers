import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { OnboardingStep } from '@/components/Onboarding';
import { Icon } from '@/components/Icon';
import { Body, Glass, Micro } from '@/components/ui';
import { appCategories } from '@/lib/data';
import { colors } from '@/lib/theme';

// 1.5 Choose what to block
export default function Apps() {
  const [picked, setPicked] = useState<Record<string, boolean>>({ social: true, video: true });
  const count = appCategories.filter((c) => picked[c.id]).reduce((n, c) => n + c.apps.length, 0);
  return (
    <OnboardingStep
      step={4}
      kicker="Your blocklist"
      title="What goes"
      italic="quiet?"
      subtitle="These apps get paused while you touch grass. Calls, texts and maps always work."
      cta={`Save ${count} apps`}
      next="/onboarding/tag"
    >
      <View style={{ gap: 10 }}>
        {appCategories.map((c) => {
          const on = !!picked[c.id];
          return (
            <Pressable key={c.id} onPress={() => setPicked((p) => ({ ...p, [c.id]: !p[c.id] }))}>
              <Glass style={{ flexDirection: 'row', alignItems: 'center', gap: 14, borderColor: on ? 'rgba(221,245,126,0.5)' : undefined }}>
                <Body size={24}>{c.emoji}</Body>
                <View style={{ flex: 1 }}>
                  <Body color={colors.text} weight="semi">{c.name}</Body>
                  <Body size={12}>{c.apps.join(' · ')}</Body>
                </View>
                <View style={{ width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, borderColor: on ? colors.lime : colors.hairline, backgroundColor: on ? colors.lime : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                  {on && <Icon name="check" size={16} color={colors.ink} stroke={2.4} />}
                </View>
              </Glass>
            </Pressable>
          );
        })}
        <Micro size={10} center color={colors.textFaint}>In the real app this opens Apple's / Android's app picker</Micro>
      </View>
    </OnboardingStep>
  );
}
