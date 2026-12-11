import React, { useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { OnboardingStep } from '@/components/Onboarding';
import { Icon, IconName } from '@/components/Icon';
import { Body, Glass, Micro } from '@/components/ui';
import { Toggle } from '@/components/Extras';
import { colors } from '@/lib/theme';

// 1.4 Permissions
export default function Permissions() {
  const isAndroid = Platform.OS === 'android';
  const items: { icon: IconName; title: string; why: string }[] = isAndroid
    ? [
        { icon: 'shield', title: 'Accessibility', why: 'Lets Grassy notice when a blocked app opens.' },
        { icon: 'list', title: 'Usage access', why: 'Shows your own stats. Never shared.' },
        { icon: 'lock', title: 'Display over apps', why: 'Shows the "you\'re touching grass" screen.' },
        { icon: 'bell', title: 'Notifications', why: 'Lawn parties and friend cheers.' },
      ]
    : [
        { icon: 'shield', title: 'Screen Time', why: 'Lets Grassy quiet the apps you pick. Apple keeps your data private.' },
        { icon: 'bell', title: 'Notifications', why: 'Lawn parties and friend cheers.' },
      ];
  const [on, setOn] = useState<Record<string, boolean>>({});
  return (
    <OnboardingStep step={3} kicker="Permissions" title="A little" italic="trust." subtitle="Here's exactly what we ask for, and why." cta="Allow" next="/onboarding/apps">
      <View style={{ gap: 10 }}>
        {items.map((it) => (
          <Pressable key={it.title} onPress={() => setOn((o) => ({ ...o, [it.title]: !o[it.title] }))}>
            <Glass style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: 'rgba(221,245,126,0.12)', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={it.icon} color={colors.lime} />
              </View>
              <View style={{ flex: 1 }}>
                <Body color={colors.text} weight="semi">{it.title}</Body>
                <Body size={13}>{it.why}</Body>
              </View>
              <Toggle on={!!on[it.title]} />
            </Glass>
          </Pressable>
        ))}
        <Micro size={10} center style={{ marginTop: 6 }} color={colors.textFaint}>
          {isAndroid ? 'Showing the Android version' : 'Showing the iPhone version · Android asks for 4 permissions'}
        </Micro>
      </View>
    </OnboardingStep>
  );
}
