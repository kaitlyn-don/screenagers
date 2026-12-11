import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Defs, Path, RadialGradient, Stop } from 'react-native-svg';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Buddy } from '@/components/Buddy';
import { Icon } from '@/components/Icon';
import { Avatar, Body, Chip, Display, Glass, LaterTag, Micro, Num } from '@/components/ui';
import { groups, me, members, recentlyInside, records } from '@/lib/data';
import { useNow, useSession } from '@/lib/session';
import { colors, formatDuration, formatShort } from '@/lib/theme';

type Row = { id: string; name: string; hue: string; secs: number; isMe?: boolean };

// Tab 2 — Lawn (live board)
export default function Lawn() {
  const [groupId, setGroupId] = useState(groups[0].id);
  const [view, setView] = useState<'list' | 'lawn'>('list');
  const now = useNow();
  const { startedAt } = useSession();
  const group = groups.find((g) => g.id === groupId)!;

  const rows: Row[] = members
    .filter((m) => m.startedAt && group.memberIds.includes(m.id))
    .map((m) => ({ id: m.id, name: m.name, hue: m.hue, secs: (now - (m.startedAt as number)) / 1000 }));
  if (startedAt) rows.push({ id: 'me', name: 'You', hue: me.hue, secs: (now - startedAt) / 1000, isMe: true });
  rows.sort((a, b) => b.secs - a.secs);
  const myIndex = rows.findIndex((r) => r.isMe);
  const total = group.memberIds.length + 1;

  return (
    <Screen right={<LiveDot />}>
      <View style={{ marginTop: 4 }}>
        <Micro color={colors.lime}>Touching grass now · {rows.length} of {total}</Micro>
        <Display size={44} style={{ marginTop: 6 }}>
          The <Display size={44} italic color={colors.lime}>lawn</Display>
        </Display>
      </View>

      <Pressable onPress={() => router.push('/results')}>
        <Glass style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderColor: 'rgba(243,198,75,0.5)' }}>
          <Body size={28}>👑</Body>
          <View style={{ flex: 1 }}>
            <Micro size={10} color="#F8D66E">Last week's Moss Boss</Micro>
            <Body color={colors.text} weight="semi">Maya · 31.5h · won a Golden Sunflower</Body>
          </View>
          <Icon name="chevron" size={18} color={colors.textDim} />
        </Glass>
      </Pressable>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {groups.map((g) => (
          <Chip key={g.id} label={`${g.emoji} ${g.name}`} active={g.id === groupId} onPress={() => setGroupId(g.id)} />
        ))}
      </ScrollView>

      <View style={styles.segment}>
        {(['list', 'lawn'] as const).map((v) => (
          <Pressable key={v} onPress={() => setView(v)} style={[styles.segItem, view === v && styles.segActive]}>
            <Icon name={v === 'list' ? 'list' : 'hill'} size={16} color={view === v ? colors.ink : colors.textDim} />
            <Micro color={view === v ? colors.ink : colors.textDim}>{v === 'list' ? 'Ranking' : 'Lawn view'}</Micro>
          </Pressable>
        ))}
      </View>

      {view === 'list' ? (
        <Glass padded={false} style={{ paddingVertical: 6 }}>
          {rows.map((r, i) => (
            <RankRow key={r.id} r={r} rank={i + 1} gap={r.isMe && i > 0 ? rows[0].secs - r.secs : 0} />
          ))}
          {!startedAt && (
            <Pressable onPress={() => router.push({ pathname: '/scan', params: { mode: 'start' } })} style={styles.ghostRow}>
              <Avatar name="Y" hue="rgba(241,240,228,0.15)" />
              <Body style={{ flex: 1 }}>You're inside · tap your tag to join the lawn</Body>
              <Icon name="nfc" size={18} color={colors.lime} />
            </Pressable>
          )}
        </Glass>
      ) : (
        <LawnView rows={rows} />
      )}

      {myIndex > 0 && (
        <Body center size={13}>
          You're <Body color={colors.lime} weight="semi">{formatShort(rows[0].secs - rows[myIndex].secs)}</Body> behind {rows[0].name}. Stay out there 🌿
        </Body>
      )}

      <Micro style={{ marginTop: 8 }}>Records</Micro>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {records.map((r) => (
          <Glass key={r.label} style={{ flex: 1, padding: 14, gap: 4 }}>
            <Micro size={9}>{r.label}</Micro>
            <Num size={17} color={colors.lime}>{r.value}</Num>
            <Body size={12} color={colors.text}>{r.name}</Body>
          </Glass>
        ))}
      </View>

      <Micro style={{ marginTop: 8 }}>Recently came inside</Micro>
      <Glass padded={false} style={{ paddingVertical: 4 }}>
        {recentlyInside.map((r) => (
          <View key={r.name} style={styles.insideRow}>
            <Body color={colors.text} weight="medium" style={{ flex: 1 }}>
              {r.name} <Body size={12}>· {r.ago}</Body>
            </Body>
            {r.emergency && <Micro color={colors.danger}>🚨 emergency</Micro>}
            <Num size={15} color={colors.textDim}>{formatShort(r.duration)}</Num>
          </View>
        ))}
      </Glass>
    </Screen>
  );
}

function RankRow({ r, rank, gap }: { r: Row; rank: number; gap: number }) {
  return (
    <Pressable
      onPress={() => (r.isMe ? router.navigate('/(tabs)') : router.push({ pathname: '/yard/[id]', params: { id: r.id } }))}
      style={[styles.rankRow, r.isMe && { backgroundColor: 'rgba(221,245,126,0.10)' }]}
    >
      <Num size={14} color={rank === 1 ? colors.lime : colors.textFaint} style={{ width: 22 }}>
        {String(rank).padStart(2, '0')}
      </Num>
      <Avatar name={r.name} hue={r.hue} size={34} />
      <View style={{ flex: 1 }}>
        <Body color={colors.text} weight="semi">
          {r.name} {r.id === 'maya' ? '👑' : ''}
        </Body>
        {r.secs < 600 ? <Body size={12} color={colors.lime}>just went outside</Body> : r.isMe && gap > 0 ? <Body size={12}>{formatShort(gap)} behind #1</Body> : null}
      </View>
      <Num size={17} color={rank === 1 ? colors.lime : colors.text}>{formatDuration(r.secs)}</Num>
    </Pressable>
  );
}

function LawnView({ rows }: { rows: Row[] }) {
  const { width } = useWindowDimensions();
  const w = Math.min(width - 36, 484);
  const h = 340;
  // fixed scatter positions on the hill
  const spots = [
    [0.5, 0.18], [0.22, 0.38], [0.76, 0.36], [0.4, 0.55], [0.66, 0.6], [0.14, 0.66], [0.86, 0.68], [0.5, 0.78],
  ];
  return (
    <View style={{ width: w, height: h, borderRadius: 30, overflow: 'hidden', alignSelf: 'center' }}>
      <Svg width={w} height={h} viewBox="0 0 100 100" preserveAspectRatio="none" style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="lawnSky" cx="50%" cy="0%" r="90%">
            <Stop offset="0" stopColor="#3D6B3A" />
            <Stop offset="1" stopColor="#0E1D12" />
          </RadialGradient>
          <RadialGradient id="lawnHill" cx="50%" cy="30%" r="80%">
            <Stop offset="0" stopColor="#6E9E45" />
            <Stop offset="0.7" stopColor="#2C4D25" />
            <Stop offset="1" stopColor="#15291A" />
          </RadialGradient>
        </Defs>
        <Path d="M0 0 H100 V100 H0 Z" fill="url(#lawnSky)" />
        <Path d="M0 30 C 25 14, 75 14, 100 30 L100 100 L0 100 Z" fill="url(#lawnHill)" />
      </Svg>
      {rows.slice(0, spots.length).map((r, i) => {
        const [x, y] = spots[i];
        const size = i === 0 ? 74 : 58;
        return (
          <View key={r.id} style={{ position: 'absolute', left: x * w - size / 2, top: y * h - size / 2, alignItems: 'center' }}>
            <Buddy size={size} growth={Math.min(1, r.secs / (5 * 3600))} glow={i === 0} mood={r.secs > 4 * 3600 ? 'sleepy' : 'happy'} />
            <View style={styles.nameTag}>
              <Micro size={9} color={r.isMe ? colors.ink : colors.text} style={r.isMe ? { backgroundColor: colors.lime, borderRadius: 4, paddingHorizontal: 3 } : undefined}>
                {r.id === 'maya' ? '👑 ' : ''}{r.name} · {formatShort(r.secs)}
              </Micro>
            </View>
          </View>
        );
      })}
      <View style={{ position: 'absolute', top: 12, right: 12 }}>
        <LaterTag />
      </View>
    </View>
  );
}

function LiveDot() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.lime, shadowColor: colors.lime, shadowOpacity: 1, shadowRadius: 6 }} />
      <Micro color={colors.lime}>Live</Micro>
    </View>
  );
}

const styles = StyleSheet.create({
  segment: { flexDirection: 'row', padding: 4, borderRadius: 99, backgroundColor: 'rgba(241,240,228,0.07)', borderWidth: StyleSheet.hairlineWidth, borderColor: colors.hairline },
  segItem: { flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', paddingVertical: 9, borderRadius: 99 },
  segActive: { backgroundColor: colors.lime },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, paddingHorizontal: 16 },
  ghostRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 16, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.hairline },
  insideRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 16 },
  nameTag: { marginTop: -4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8, backgroundColor: 'rgba(7,16,10,0.55)' },
});
