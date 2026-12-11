import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Toggle } from '@/components/Extras';
import { Icon, IconName } from '@/components/Icon';
import { Body, Display, Divider, Glass, Micro } from '@/components/ui';
import { colors } from '@/lib/theme';

// Settings
export default function Settings() {
  const [t, setT] = useState<Record<string, boolean>>({ cheers: true, parties: true, nudges: false, public: true });
  const flip = (k: string) => setT((s) => ({ ...s, [k]: !s[k] }));
  return (
    <Screen back tabbed={false}>
      <Display size={40}>
        Settings
      </Display>

      <Section title="Blocking">
        <Row icon="lock" label="Blocklists" value="3 lists" />
        <Divider />
        <Row icon="tag" label="Grass tags" value="1 paired" />
        <Divider />
        <Row icon="alert" label="Emergency unlocks" value="2 / week" />
        <Divider />
        <Row icon="shield" label="Preview block screen" onPress={() => router.push('/shield')} />
      </Section>

      <Section title="Notifications">
        <ToggleRow label="Friend cheers" on={t.cheers} onPress={() => flip('cheers')} />
        <Divider />
        <ToggleRow label="Lawn party invites" on={t.parties} onPress={() => flip('parties')} />
        <Divider />
        <ToggleRow label="Nudges when friends are out" on={t.nudges} onPress={() => flip('nudges')} />
      </Section>

      <Section title="Privacy">
        <ToggleRow label="Show my stats to my groups" on={t.public} onPress={() => flip('public')} />
        <Divider />
        <Row icon="close" label="Blocked users" value="0" />
      </Section>

      <Section title="Account">
        <Row icon="you" label="Edit profile & buddy" />
        <Divider />
        <Row icon="back" label="Log out" />
        <Divider />
        <Row icon="close" label="Delete account" danger />
      </Section>

      <Body center size={12} color={colors.textFaint}>Grassy demo v0.1 · nothing here is saved</Body>
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Micro>{title}</Micro>
      <Glass padded={false} style={{ paddingVertical: 4 }}>{children}</Glass>
    </View>
  );
}

function Row({ icon, label, value, danger, onPress }: { icon: IconName; label: string; value?: string; danger?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Icon name={icon} size={18} color={danger ? colors.danger : colors.textDim} />
      <Body style={{ flex: 1 }} color={danger ? colors.danger : colors.text}>{label}</Body>
      {value ? <Body size={13}>{value}</Body> : null}
      {!danger && <Icon name="chevron" size={16} color={colors.textFaint} />}
    </Pressable>
  );
}

function ToggleRow({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Body style={{ flex: 1 }} color={colors.text}>{label}</Body>
      <Toggle on={on} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16 },
});
