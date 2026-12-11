import React, { useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Yard } from '@/components/Yard';
import { Faces } from '@/components/Faces';
import { Icon } from '@/components/Icon';
import { CoinIcon, CoinPill } from '@/components/Coins';
import { Body, Button, Chip, Display, Glass, LaterTag, Micro, Num } from '@/components/ui';
import { me, members } from '@/lib/data';
import { SPECIES, stageOf } from '@/lib/plants';
import { useLiveHours, useSession } from '@/lib/session';
import { colors, formatDuration } from '@/lib/theme';

const out = members.filter((m) => m.startedAt);

// Tab 1 — Home: your yard
export default function Home() {
  const { startedAt } = useSession();
  return startedAt ? <Active startedAt={startedAt} /> : <Idle />;
}

function useYardWidth() {
  const { width } = useWindowDimensions();
  return Math.min(width - 36, 484);
}

function Idle() {
  const [list, setList] = useState('Social + Video');
  const { coins, plots, houseColor } = useSession();
  const w = useYardWidth();
  const planted = plots.filter(Boolean);
  const bloomed = planted.filter((p) => p && stageOf(p.progress, SPECIES[p.species].hours) === 3).length;

  return (
    <Screen right={<CoinPill amount={coins} onPress={() => router.push('/shop')} />}>
      <View style={{ marginTop: 4 }}>
        <Micro color={colors.lime}>Status · inside</Micro>
        <Display size={42} style={{ marginTop: 6 }}>
          Sir Moss <Display size={42} italic color={colors.lime}>misses you.</Display>
        </Display>
      </View>

      <Glass padded={false} style={{ borderRadius: 30 }}>
        <Yard width={w} plots={plots} houseColor={houseColor} health={0.75} onPlotPress={(i) => router.push({ pathname: '/plot', params: { i: String(i) } })} />
        <View style={styles.yardBar}>
          <Body size={13} color={colors.text}>
            🌱 {planted.length - bloomed} growing · ✨ {bloomed} bloomed
          </Body>
          <Pressable onPress={() => router.push('/shop')} style={styles.shopBtn}>
            <Icon name="sprout" size={15} color={colors.ink} />
            <Body size={13} weight="semi" color={colors.ink}>Seed shop</Body>
          </Pressable>
        </View>
      </Glass>

      <Pressable onPress={() => router.push({ pathname: '/scan', params: { mode: 'start' } })}>
        <Glass style={styles.tagRow}>
          <View style={styles.nfcCircle}>
            <Icon name="nfc" size={24} color={colors.ink} stroke={2} />
          </View>
          <View style={{ flex: 1 }}>
            <Display size={21}>
              Tap your tag to <Display size={21} italic color={colors.lime}>touch grass</Display>
            </Display>
            <Body size={12}>Your plants only grow while you're outside.</Body>
          </View>
        </Glass>
      </Pressable>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Stat label="Today" value="2h 03m" />
        <Stat label="Streak" value={`${me.streak} days`} icon />
        <Stat label="Moss Boss race" value="#3" />
      </View>

      <Pressable onPress={() => router.navigate('/(tabs)/lawn')}>
        <Glass style={styles.row}>
          <Faces people={out.slice(0, 4)} />
          <Body color={colors.text} style={{ flex: 1 }}>
            <Body color={colors.lime} weight="semi">{out.length} friends</Body> are touching grass rn
          </Body>
          <Icon name="chevron" size={18} color={colors.textDim} />
        </Glass>
      </Pressable>

      <Micro>Blocklist for next session</Micro>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        {['Social + Video', 'Everything', 'Study mode'].map((l) => (
          <Chip key={l} label={l} active={list === l} onPress={() => setList(l)} />
        ))}
      </View>

      <Glass style={styles.row}>
        <Icon name="bell" size={20} color={colors.textDim} />
        <View style={{ flex: 1 }}>
          <Body color={colors.text} weight="medium">Bedtime grass</Body>
          <Body size={12}>Every night · 11:00 PM – 7:00 AM</Body>
        </View>
        <LaterTag />
      </Glass>
    </Screen>
  );
}

function Active({ startedAt }: { startedAt: number }) {
  const live = useLiveHours();
  const { emergencyLeft, plots, houseColor, fastForward, coins } = useSession();
  const w = useYardWidth();
  const since = new Date(startedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const earning = Math.floor(live * 10) + 5;
  return (
    <Screen variant="meadow" right={<CoinPill amount={coins} />}>
      <View style={{ alignItems: 'center', marginTop: 4, gap: 2 }}>
        <Micro color={colors.lime}>Touching grass since {since}</Micro>
        <Num size={60} color={colors.cream} style={{ marginTop: 6 }}>
          {formatDuration(live * 3600)}
        </Num>
        <Body center color={colors.text}>
          Your garden is <Display size={17} italic color={colors.lime}>growing</Display> 🌱
        </Body>
      </View>

      <Glass padded={false} style={{ borderRadius: 30 }}>
        <Yard width={w} plots={plots} houseColor={houseColor} health={0.95} extraHours={live} sunny />
        <View style={styles.yardBar}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <CoinIcon size={16} />
            <Body size={13} color={colors.text}>+{earning} coins when you finish</Body>
          </View>
          <Pressable onPress={fastForward} hitSlop={8}>
            <Micro color={colors.lime}>⏩ +1h (demo)</Micro>
          </Pressable>
        </View>
      </Glass>

      <Pressable onPress={() => router.navigate('/(tabs)/lawn')}>
        <Glass style={styles.row}>
          <Faces people={out.slice(0, 5)} />
          <Body color={colors.text} style={{ flex: 1 }}>
            You + <Body color={colors.lime} weight="semi">{out.length} friends</Body> on the lawn
          </Body>
          <Micro color={colors.lime}>#3</Micro>
        </Glass>
      </Pressable>

      <Button label="Tap tag to come back inside" icon={<Icon name="nfc" size={18} color={colors.ink} />} onPress={() => router.push({ pathname: '/scan', params: { mode: 'stop' } })} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6 }}>
        <Pressable onPress={() => router.push('/emergency')} hitSlop={8}>
          <Micro color={colors.danger}>Emergency unlock · {emergencyLeft} left</Micro>
        </Pressable>
        <Pressable onPress={() => router.push('/shield')} hitSlop={8}>
          <Micro>Preview block screen →</Micro>
        </Pressable>
      </View>
    </Screen>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon?: boolean }) {
  return (
    <Glass style={{ flex: 1, paddingVertical: 14, paddingHorizontal: 14, gap: 6 }}>
      <Micro size={9}>{label}</Micro>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        {icon && <Icon name="flame" size={16} color={colors.petal} />}
        <Num size={18}>{value}</Num>
      </View>
    </Glass>
  );
}

const styles = StyleSheet.create({
  yardBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: 'rgba(7,16,10,0.35)' },
  shopBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.lime, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 99 },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 16 },
  nfcCircle: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', shadowColor: colors.lime, shadowOpacity: 0.5, shadowRadius: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
});
