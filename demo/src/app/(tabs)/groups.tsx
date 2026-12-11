import React from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Faces } from '@/components/Faces';
import { Icon } from '@/components/Icon';
import { Progress } from '@/components/Progress';
import { Body, Button, Display, Glass, Micro } from '@/components/ui';
import { groups, members } from '@/lib/data';
import { colors } from '@/lib/theme';

// Tab 3 — Groups
export default function Groups() {
  return (
    <Screen right="Invite-only">
      <View style={{ marginTop: 4 }}>
        <Micro color={colors.lime}>{groups.length} groups</Micro>
        <Display size={44} style={{ marginTop: 6 }}>
          Your <Display size={44} italic color={colors.lime}>people</Display>
        </Display>
      </View>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button style={{ flex: 1 }} small label="New group" icon={<Icon name="plus" size={16} color={colors.ink} />} onPress={() => router.push({ pathname: '/join', params: { mode: 'create' } })} />
        <Button style={{ flex: 1 }} small kind="glass" label="Join with code" icon={<Icon name="link" size={16} />} onPress={() => router.push('/join')} />
      </View>

      {groups.map((g) => {
        const people = members.filter((m) => g.memberIds.includes(m.id));
        const live = people.filter((m) => m.startedAt).length;
        return (
          <Pressable key={g.id} onPress={() => router.push({ pathname: '/group/[id]', params: { id: g.id } })}>
            <Glass style={{ gap: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: 'rgba(221,245,126,0.12)', alignItems: 'center', justifyContent: 'center' }}>
                  <Body size={24}>{g.emoji}</Body>
                </View>
                <View style={{ flex: 1 }}>
                  <Display size={22}>{g.name}</Display>
                  <Body size={12}>{people.length + 1} members · {live > 0 ? <Body size={12} color={colors.lime}>{live} on the lawn now</Body> : 'all inside'}</Body>
                </View>
                <Icon name="chevron" size={18} color={colors.textDim} />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Faces people={people.slice(0, 5)} size={24} />
                <View style={{ flex: 1, gap: 6 }}>
                  <Progress value={g.doneHours / g.goalHours} />
                  <Micro size={9}>
                    Weekly goal · {g.doneHours}/{g.goalHours}h
                  </Micro>
                </View>
              </View>
            </Glass>
          </Pressable>
        );
      })}
    </Screen>
  );
}
