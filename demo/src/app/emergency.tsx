import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Sheet } from '@/components/Sheet';
import { Buddy } from '@/components/Buddy';
import { Body, Button, Display, Micro } from '@/components/ui';
import { useSession } from '@/lib/session';
import { colors } from '@/lib/theme';

// Emergency unlock confirm
export default function Emergency() {
  const { emergencyLeft, stop } = useSession();
  return (
    <Sheet>
      <View style={{ alignItems: 'center', gap: 8 }}>
        <Buddy size={110} mood="surprised" growth={0.5} />
        <Micro color={colors.danger}>Emergency unlock</Micro>
        <Display size={32} center>
          Run back <Display size={32} italic color={colors.danger}>inside?</Display>
        </Display>
        <Body center>
          No tag needed, but your group will see 🚨 next to this session and your streak pauses. You have {emergencyLeft} left this week.
        </Body>
      </View>
      <Button label="Stay outside 🌿" onPress={() => router.back()} />
      <Button
        kind="ghost"
        label="Unlock anyway"
        onPress={() => {
          stop(true);
          router.replace({ pathname: '/summary', params: { emergency: '1' } });
        }}
      />
    </Sheet>
  );
}
