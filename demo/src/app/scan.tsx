import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Sheet } from '@/components/Sheet';
import { Pulse } from '@/components/Extras';
import { Body, Button, Display, Micro } from '@/components/ui';
import { useSession } from '@/lib/session';
import { colors } from '@/lib/theme';

// NFC scan sheet (fake: auto-succeeds after a moment)
export default function Scan() {
  const { mode } = useLocalSearchParams<{ mode?: 'start' | 'stop' }>();
  const starting = mode !== 'stop';
  const { start, stop } = useSession();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setDone(true), 1500);
    const b = setTimeout(() => {
      if (starting) {
        start();
        router.back();
      } else {
        stop(false);
        router.replace('/summary');
      }
    }, 2400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <Sheet>
      <View style={{ alignItems: 'center', gap: 10, paddingVertical: 10 }}>
        <Micro color={colors.lime}>{done ? 'Tag read' : 'Ready to scan'}</Micro>
        <Pulse done={done} size={160} />
        <Display size={30} center>
          {done ? (starting ? 'Off you go 🌱' : 'Welcome back in') : starting ? 'Tap your tag to go outside' : 'Tap your tag to come back in'}
        </Display>
        <Body center size={13}>
          {done ? (starting ? 'Your apps are going quiet…' : 'Unlocking your apps…') : 'Hold the top of your phone near your grass tag.'}
        </Body>
      </View>
      <Button kind="glass" label="Cancel" onPress={() => router.back()} />
    </Sheet>
  );
}
