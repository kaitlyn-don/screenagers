import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Icon, IconName } from '@/components/Icon';
import { Progress } from '@/components/Progress';
import { Avatar, Body, Button, Display, Divider, Glass, LaterTag, Micro, Num } from '@/components/ui';
import { feed, groups, me, members } from '@/lib/data';
import { colors } from '@/lib/theme';

// Group detail
export default function GroupDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const g = groups.find((x) => x.id === id) ?? groups[0];
  const people = members.filter((m) => g.memberIds.includes(m.id));
  const board = [...people.map((p) => ({ name: p.name, hue: p.hue, h: p.weekHours, live: !!p.startedAt })), { name: 'You', hue: me.hue, h: me.weekHours, live: false }].sort((a, b) => b.h - a.h);
  const max = board[0].h;

  return (
    <Screen back tabbed={false} right="Invite-only">
      <View style={{ alignItems: 'center', gap: 6, marginTop: 4 }}>
        <Body size={44}>{g.emoji}</Body>
        <Display size={40} center>{g.name}</Display>
        <Micro>{people.length + 1} members · admin: you</Micro>
      </View>

      {/* Invite */}
      <Glass style={{ alignItems: 'center', gap: 10 }}>
        <Micro>Invite code</Micro>
        <Num size={34} color={colors.lime} style={{ letterSpacing: 6 }}>{g.code}</Num>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Button small kind="glass" label="Copy link" icon={<Icon name="link" size={16} />} />
          <Button small label="Share invite" icon={<Icon name="share" size={16} color={colors.ink} />} />
        </View>
      </Glass>

      {/* Lawn party */}
      <Glass style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <Body size={28}>🧺</Body>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Body color={colors.text} weight="semi">Start a lawn party</Body>
            <LaterTag />
          </View>
          <Body size={12}>Everyone gets a ping to touch grass together.</Body>
        </View>
        <Icon name="chevron" size={18} color={colors.textDim} />
      </Glass>

      {/* Challenge */}
      <Glass style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Micro color={colors.lime}>This week's challenge</Micro>
          <LaterTag />
        </View>
        <Display size={24}>
          {g.goalHours} hours <Display size={24} italic color={colors.lime}>together</Display>
        </Display>
        <Progress value={g.doneHours / g.goalHours} height={8} />
        <Body size={12}>{g.doneHours}h done · {g.goalHours - g.doneHours}h to go · ends Sunday</Body>
      </Glass>

      {/* Weekly leaderboard */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <Micro>Race for Moss Boss 👑</Micro>
        <Micro color={colors.lime}>ends Sun 9 PM</Micro>
      </View>
      <Glass style={{ gap: 12 }}>
        {board.map((b, i) => (
          <View key={b.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Num size={13} color={i === 0 ? colors.lime : colors.textFaint} style={{ width: 20 }}>{i + 1}</Num>
            <Avatar name={b.name} hue={b.hue} size={26} />
            <View style={{ flex: 1, gap: 5 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body size={13} color={b.name === 'You' ? colors.lime : colors.text} weight="medium">
                  {b.name} {b.live ? '🌱' : ''}
                </Body>
                <Num size={13} color={colors.textDim}>{b.h.toFixed(1)}h</Num>
              </View>
              <View style={{ height: 4, borderRadius: 4, backgroundColor: 'rgba(241,240,228,0.08)' }}>
                <View style={{ width: `${(b.h / max) * 100}%`, height: 4, borderRadius: 4, backgroundColor: b.name === 'You' ? colors.lime : 'rgba(221,245,126,0.45)' }} />
              </View>
            </View>
          </View>
        ))}
      </Glass>

      {/* Feed */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
        <Micro>Activity</Micro>
        <LaterTag />
      </View>
      <Glass padded={false} style={{ paddingVertical: 4 }}>
        {feed.map((f, i) => (
          <View key={i}>
            {i > 0 && <Divider />}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 }}>
              <Body style={{ flex: 1 }} size={14}>
                <Body color={colors.text} weight="semi">{f.who}</Body> {f.text}
              </Body>
              <Micro size={9}>{f.ago}</Micro>
              <Pressable hitSlop={8}>
                <Body size={16}>🌱</Body>
              </Pressable>
            </View>
          </View>
        ))}
      </Glass>

      {/* Admin */}
      <Micro style={{ marginTop: 6 }}>Group settings · admin</Micro>
      <Glass padded={false} style={{ paddingVertical: 4 }}>
        <AdminRow icon="groups" label="Manage members" />
        <Divider />
        <AdminRow icon="link" label="Reset invite code" />
        <Divider />
        <AdminRow icon="gear" label="Rename group" />
        <Divider />
        <AdminRow icon="close" label="Leave group" danger />
      </Glass>
    </Screen>
  );
}

function AdminRow({ icon, label, danger }: { icon: IconName; label: string; danger?: boolean }) {
  return (
    <Pressable style={styles.adminRow}>
      <Icon name={icon} size={18} color={danger ? colors.danger : colors.textDim} />
      <Body style={{ flex: 1 }} color={danger ? colors.danger : colors.text}>{label}</Body>
      {!danger && <Icon name="chevron" size={16} color={colors.textFaint} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  adminRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16 },
});
