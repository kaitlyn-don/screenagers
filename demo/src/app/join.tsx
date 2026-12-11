import React, { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Sheet } from '@/components/Sheet';
import { Body, Button, Display, Glass, Micro, Num } from '@/components/ui';
import { colors, fonts } from '@/lib/theme';

const EMOJIS = ['🌿', '📚', '🏡', '🏃', '🎧', '🍵', '🌙', '🧺'];

// Join with code / create a group
export default function Join() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const creating = mode === 'create';
  const [value, setValue] = useState('');
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [created, setCreated] = useState(false);

  if (creating && created) {
    return (
      <Sheet>
        <View style={{ alignItems: 'center', gap: 10 }}>
          <Body size={44}>{emoji}</Body>
          <Display size={30} center>{value || 'New group'} is ready</Display>
          <Micro>Send this code to your friends</Micro>
          <Num size={38} color={colors.lime} style={{ letterSpacing: 6 }}>LEAF-88</Num>
        </View>
        <Button label="Share invite link" onPress={() => router.back()} />
        <Button kind="ghost" label="Done" onPress={() => router.back()} />
      </Sheet>
    );
  }

  return (
    <Sheet>
      <Micro color={colors.lime}>{creating ? 'New group' : 'Join a group'}</Micro>
      <Display size={32}>
        {creating ? 'Name your ' : 'Got a '}
        <Display size={32} italic color={colors.lime}>{creating ? 'lawn' : 'code?'}</Display>
      </Display>
      {creating && (
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {EMOJIS.map((e) => (
            <Pressable key={e} onPress={() => setEmoji(e)}>
              <View style={{ width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: emoji === e ? 'rgba(221,245,126,0.2)' : 'rgba(241,240,228,0.06)', borderWidth: 1, borderColor: emoji === e ? colors.lime : 'transparent' }}>
                <Body size={22}>{e}</Body>
              </View>
            </Pressable>
          ))}
        </View>
      )}
      <Glass padded={false} style={{ paddingHorizontal: 16 }}>
        <TextInput
          value={value}
          onChangeText={(t) => setValue(creating ? t : t.toUpperCase())}
          placeholder={creating ? 'e.g. Study Squad' : 'MOSS-42'}
          placeholderTextColor={colors.textFaint}
          autoCapitalize={creating ? 'words' : 'characters'}
          style={
            creating
              ? { fontFamily: fonts.bodyMedium, fontSize: 18, color: colors.text, paddingVertical: 16 }
              : { fontFamily: fonts.monoMedium, fontSize: 26, letterSpacing: 4, color: colors.lime, paddingVertical: 16, textAlign: 'center' }
          }
        />
      </Glass>
      <Body size={12} color={colors.textFaint}>{creating ? "Only people with your code can join. You're the admin." : 'Ask a friend for their group code or invite link.'}</Body>
      <Button label={creating ? 'Create group' : 'Join'} onPress={() => (creating ? setCreated(true) : router.back())} />
    </Sheet>
  );
}
