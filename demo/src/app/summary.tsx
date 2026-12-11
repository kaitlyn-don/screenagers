import React from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Sheet } from '@/components/Sheet';
import { Buddy } from '@/components/Buddy';
import { Icon } from '@/components/Icon';
import { Body, Button, Display, LaterTag, Micro } from '@/components/ui';
import { useSession } from '@/lib/session';
import { colors, formatShort } from '@/lib/theme';

// Session summary — cream editorial card
export default function Summary() {
  const { lastDuration, lastEarned, lastGrowth } = useSession();
  const { emergency } = useLocalSearchParams<{ emergency?: string }>();
  const ink = colors.ink;
  return (
    <Sheet light>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Micro color={ink}>Session complete</Micro>
        <Micro color={ink}>{new Date().toLocaleDateString([], { month: 'short', day: 'numeric' })}</Micro>
      </View>
      <View style={{ alignItems: 'center' }}>
        <Buddy size={130} growth={0.85} mood={emergency ? 'surprised' : 'happy'} />
        <Display size={22} color={ink} center italic>
          {emergency ? 'you ran back inside after' : 'you touched grass for'}
        </Display>
        <Display size={76} color={ink} center>
          {formatShort(lastDuration)}
        </Display>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Pill text={`🪙 +${lastEarned} coins`} />
        <Pill text={emergency ? '😮 Plants didn\'t grow' : `🌱 Garden grew ${lastGrowth.toFixed(1)}h`} />
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Pill text={emergency ? '🚨 Emergency used' : '🔥 Streak · 7 days'} />
        <Pill text={emergency ? 'Streak paused' : '↑ Passed Jordan · #2'} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Button style={{ flex: 1 }} kind="dark" label="Share card" icon={<Icon name="share" size={16} />} />
        <LaterTag />
      </View>
      <Button label="Done" onPress={() => router.back()} />
      <Body center size={11} color="rgba(7,16,10,0.5)">Your group just saw this on the lawn.</Body>
    </Sheet>
  );
}

function Pill({ text }: { text: string }) {
  return (
    <View style={{ flex: 1, paddingVertical: 10, borderRadius: 99, backgroundColor: 'rgba(31,51,34,0.08)', alignItems: 'center' }}>
      <Body size={12} color={colors.ink} weight="medium">{text}</Body>
    </View>
  );
}
