import React from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Buddy } from '@/components/Buddy';
import { Icon } from '@/components/Icon';
import { Body, Display, Divider, Glass, LaterTag, Micro, Num } from '@/components/ui';
import { badges, history, me } from '@/lib/data';
import { colors, formatShort } from '@/lib/theme';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// Tab 4 — You
export default function You() {
  const max = Math.max(...me.week);
  return (
    <Screen
      right={
        <Pressable onPress={() => router.push('/settings')} hitSlop={10} style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(241,240,228,0.08)' }}>
          <Icon name="gear" size={20} />
        </Pressable>
      }
    >
      <View style={{ alignItems: 'center', gap: 4 }}>
        <Buddy size={150} growth={0.8} glow />
        <Display size={36}>
          {me.handle.replace('@', '')}
        </Display>
        <Micro color={colors.lime}>{me.totalHours}h lifetime · 🏆 0 Moss Boss wins</Micro>
      </View>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Big label="This week" value={`${me.weekHours}h`} />
        <Big label="Streak" value={`${me.streak}d`} sub={`best ${me.bestStreak}d`} />
        <Big label="Longest" value={formatShort(me.longest)} />
      </View>

      {/* weekly chart */}
      <Glass style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Micro>Hours touching grass</Micro>
          <Micro color={colors.lime}>This week</Micro>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 120, gap: 10 }}>
          {me.week.map((h, i) => (
            <View key={i} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
              <Num size={10} color={colors.textFaint}>{h.toFixed(1)}</Num>
              <View style={{ width: '100%', height: (h / max) * 80, borderRadius: 8, backgroundColor: i === 5 ? colors.lime : 'rgba(221,245,126,0.35)' }} />
              <Micro size={10}>{DAYS[i]}</Micro>
            </View>
          ))}
        </View>
      </Glass>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
        <Micro>Badges</Micro>
        <LaterTag />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {badges.map((b) => (
          <Glass key={b.name} style={{ width: '31%', flexGrow: 1, alignItems: 'center', paddingVertical: 14, gap: 4, opacity: b.got ? 1 : 0.4 }}>
            <Body size={26}>{b.emoji}</Body>
            <Micro size={9} center>{b.name}</Micro>
          </Glass>
        ))}
      </View>

      <Micro style={{ marginTop: 6 }}>History</Micro>
      <Glass padded={false} style={{ paddingVertical: 4 }}>
        {history.map((h, i) => (
          <View key={i}>
            {i > 0 && <Divider />}
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Body color={colors.text} weight="medium">{h.day}</Body>
                <Body size={12}>started {h.time}</Body>
              </View>
              {h.emergency && <Micro color={colors.danger}>🚨 emergency</Micro>}
              <Num size={16}>{formatShort(h.duration)}</Num>
            </View>
          </View>
        ))}
      </Glass>
    </Screen>
  );
}

function Big({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Glass style={{ flex: 1, padding: 14, gap: 4 }}>
      <Micro size={9}>{label}</Micro>
      <Num size={22} color={colors.cream}>{value}</Num>
      {sub ? <Body size={11}>{sub}</Body> : null}
    </Glass>
  );
}
