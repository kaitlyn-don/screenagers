import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Buddy } from '@/components/Buddy';
import { Plant } from '@/components/Plant';
import { CoinIcon } from '@/components/Coins';
import { Avatar, Body, Display, Glass, Micro, Num } from '@/components/ui';
import { members } from '@/lib/data';
import { colors } from '@/lib/theme';

const podium = [
  { m: members[0], hours: 31.5, place: 1 },
  { m: members[1], hours: 24.2, place: 2 },
  { name: 'You', hue: '#DDF57E', hours: 21.3, place: 3 },
];

// Weekly results: who's the Moss Boss
export default function Results() {
  const first = podium[0];
  const order = [podium[1], podium[0], podium[2]];
  return (
    <Screen back tabbed={false} variant="meadow" hill right="Week of Dec 1">
      <View style={{ alignItems: 'center', gap: 6 }}>
        <Micro color={colors.lime}>Study Squad · weekly results</Micro>
        <Display size={44} center>
          {('m' in first && first.m?.name) || ''} is the
        </Display>
        <Display size={52} italic center color={colors.lime}>
          Moss Boss 👑
        </Display>
      </View>

      <View style={{ alignItems: 'center', marginVertical: -6 }}>
        <Buddy size={150} glow />
      </View>

      {/* podium */}
      <View style={styles.podium}>
        {order.map((p) => {
          const name = 'm' in p && p.m ? p.m.name : (p as any).name;
          const hue = 'm' in p && p.m ? p.m.hue : (p as any).hue;
          const h = p.place === 1 ? 130 : p.place === 2 ? 100 : 80;
          return (
            <View key={p.place} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
              <Avatar name={name} hue={hue} size={p.place === 1 ? 52 : 42} />
              <Body color={colors.text} weight="semi">{name}</Body>
              <Num size={13} color={colors.textDim}>{p.hours}h</Num>
              <Glass padded={false} style={[styles.step, { height: h, borderColor: p.place === 1 ? 'rgba(243,198,75,0.6)' : undefined }]}>
                <Display size={36} color={p.place === 1 ? '#F8D66E' : colors.text}>{p.place}</Display>
              </Glass>
            </View>
          );
        })}
      </View>

      <Micro style={{ marginTop: 6 }}>Prizes</Micro>
      <Glass style={{ gap: 14 }}>
        <Prize place="🥇 Maya" label="Golden Sunflower seed" plant="goldsun" />
        <Prize place="🥈 Jordan" label="Moonflower seed" plant="moonflower" />
        <Prize place="🥉 You" label="50 coins" coins={50} />
        <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.hairline }} />
        <Body size={13} color={colors.text}>
          🎯 Group goal hit: 120h together. <Body size={13} color={colors.lime}>Everyone gets +30 coins.</Body>
        </Body>
      </Glass>

      <Body center size={12} color={colors.textFaint}>New race starts now · ends Sunday at 9 PM</Body>
    </Screen>
  );
}

function Prize({ place, label, plant, coins }: { place: string; label: string; plant?: 'goldsun' | 'moonflower'; coins?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ width: 52, alignItems: 'center' }}>{plant ? <Plant species={plant} stage={3} size={52} /> : <CoinIcon size={34} />}</View>
      <View style={{ flex: 1 }}>
        <Body color={colors.text} weight="semi">{place}</Body>
        <Body size={13}>{label}</Body>
      </View>
      {coins ? <Num size={15} color="#F8D66E">+{coins}</Num> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  podium: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  step: { width: '100%', alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
});
