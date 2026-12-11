import React, { useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Yard } from '@/components/Yard';
import { Body, Button, Display, Glass, Micro, Num } from '@/components/ui';
import { members } from '@/lib/data';
import { friendGarden } from '@/lib/plants';
import { useNow } from '@/lib/session';
import { colors, formatShort } from '@/lib/theme';

const HOUSES = ['#F1E6CF', '#F6D3D9', '#D6E6F5', '#E8E0F5', '#FCE7B8', '#D9EDD2'];

// Visit a friend's yard
export default function VisitYard() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const m = members.find((x) => x.id === id) ?? members[0];
  const idx = members.indexOf(m);
  const { width } = useWindowDimensions();
  const w = Math.min(width - 36, 484);
  const now = useNow();
  const [sent, setSent] = useState(false);
  const neglected = m.streak === 0 && !m.startedAt;
  const live = m.startedAt ? (now - m.startedAt) / 1000 : 0;
  const plots = friendGarden(idx + 11, m.weekHours);
  const mossBoss = m.id === 'maya';

  return (
    <Screen back tabbed={false} right={m.startedAt ? '● outside now' : 'inside'}>
      <View>
        <Micro color={colors.lime}>{m.handle}{mossBoss ? ' · 👑 Moss Boss' : ''}</Micro>
        <Display size={42} style={{ marginTop: 6 }}>
          {m.name}'s <Display size={42} italic color={colors.lime}>yard</Display>
        </Display>
      </View>

      <Glass padded={false} style={{ borderRadius: 30 }}>
        <Yard width={w} plots={plots} houseColor={HOUSES[idx % HOUSES.length]} health={neglected ? 0.3 : 0.85} mood={neglected ? 'sleepy' : 'happy'} sunny={!!m.startedAt} />
      </Glass>
      {neglected && <Body center size={13}>{m.name}'s plants are getting sleepy 😴 They haven't been outside in a few days.</Body>}

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Tile label="This week" value={`${m.weekHours}h`} />
        <Tile label="Streak" value={`${m.streak}d`} />
        <Tile label={m.startedAt ? 'Out for' : 'Moss Boss wins'} value={m.startedAt ? formatShort(live) : mossBoss ? '3' : '0'} />
      </View>

      {m.startedAt ? (
        <Button label={sent ? 'Cheer sent 🌱' : `Cheer ${m.name} on 🌱`} onPress={() => setSent(true)} />
      ) : (
        <Button label={sent ? 'Nudge sent 👋' : `Nudge ${m.name} to go outside 👋`} onPress={() => setSent(true)} />
      )}
      <Body center size={12} color={colors.textFaint}>
        {m.startedAt ? "They'll see your cheer when they come back inside." : "They'll get a gentle notification from Sir Moss."}
      </Body>
    </Screen>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <Glass style={{ flex: 1, padding: 14, gap: 4 }}>
      <Micro size={9}>{label}</Micro>
      <Num size={20} color={colors.cream}>{value}</Num>
    </Glass>
  );
}
