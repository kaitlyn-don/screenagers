import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Backdrop } from './Backdrop';
import { Icon } from './Icon';
import { Micro } from './ui';
import { colors } from '@/lib/theme';

/** Standard tab screen: backdrop + scroll + poster-style corner labels. */
export function Screen({
  children,
  left = 'Grassy',
  right,
  variant = 'forest',
  hill = false,
  scroll = true,
  tabbed = true,
  back = false,
}: {
  children: React.ReactNode;
  left?: string;
  right?: React.ReactNode;
  variant?: 'forest' | 'mist' | 'meadow';
  hill?: boolean;
  scroll?: boolean;
  tabbed?: boolean;
  back?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const header = (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      {back ? (
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtn}>
          <Icon name="back" size={20} />
        </Pressable>
      ) : (
        <Micro color={colors.text}>{left}</Micro>
      )}
      <View>{typeof right === 'string' ? <Micro>{right}</Micro> : right}</View>
    </View>
  );
  const bottomPad = tabbed ? 120 + insets.bottom : 40 + insets.bottom;
  return (
    <View style={{ flex: 1, backgroundColor: colors.ink }}>
      <Backdrop variant={variant} hill={hill} />
      {scroll ? (
        <ScrollView contentContainerStyle={{ paddingBottom: bottomPad }} showsVerticalScrollIndicator={false}>
          {header}
          <View style={styles.body}>{children}</View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1, paddingBottom: bottomPad }}>
          {header}
          <View style={[styles.body, { flex: 1 }]}>{children}</View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 22, paddingBottom: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44 },
  body: { paddingHorizontal: 18, gap: 14, width: '100%', maxWidth: 520, alignSelf: 'center' },
  backBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(241,240,228,0.08)' },
});
