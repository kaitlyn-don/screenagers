import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Backdrop } from './Backdrop';
import { Icon } from './Icon';
import { Body, Button, Display, Micro } from './ui';
import { colors } from '@/lib/theme';

export const STEPS = ['signin', 'profile', 'permissions', 'apps', 'tag', 'group'] as const;

/** Shared frame for onboarding steps: back, progress, title, content, CTA. */
export function OnboardingStep({
  step,
  kicker,
  title,
  italic,
  subtitle,
  children,
  cta = 'Continue',
  next,
  secondary,
  onSecondary,
  onNext,
}: {
  step: number; // 1-based among STEPS
  kicker: string;
  title: string;
  italic?: string;
  subtitle?: string;
  children?: React.ReactNode;
  cta?: string;
  next?: string;
  secondary?: string;
  onSecondary?: () => void;
  onNext?: () => void;
}) {
  const insets = useSafeAreaInsets();
  const go = onNext ?? (() => next && router.push(next as any));
  return (
    <View style={{ flex: 1, backgroundColor: colors.ink }}>
      <Backdrop variant="forest" hill={false} />
      <View style={[styles.top, { paddingTop: insets.top + 10 }]}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.back}>
          <Icon name="back" size={20} />
        </Pressable>
        <View style={styles.dots}>
          {STEPS.map((_, i) => (
            <View key={i} style={[styles.dot, i < step && { backgroundColor: colors.lime, width: i === step - 1 ? 22 : 8 }]} />
          ))}
        </View>
        <Micro>{`${String(step).padStart(2, '0')} / ${String(STEPS.length).padStart(2, '0')}`}</Micro>
      </View>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 140 + insets.bottom }]} showsVerticalScrollIndicator={false}>
        <Micro color={colors.lime}>{kicker}</Micro>
        <Display size={40}>
          {title}
          {italic ? <Display size={40} italic color={colors.lime}>{` ${italic}`}</Display> : null}
        </Display>
        {subtitle ? <Body>{subtitle}</Body> : null}
        <View style={{ height: 8 }} />
        {children}
      </ScrollView>
      <View style={[styles.bottom, { paddingBottom: insets.bottom + 16 }]}>
        <Button label={cta} onPress={go} />
        {secondary ? <Button label={secondary} kind="ghost" small onPress={onSecondary ?? go} /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, gap: 12 },
  back: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(241,240,228,0.08)' },
  dots: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { width: 8, height: 4, borderRadius: 4, backgroundColor: 'rgba(241,240,228,0.2)' },
  content: { paddingHorizontal: 22, paddingTop: 28, gap: 12, width: '100%', maxWidth: 520, alignSelf: 'center' },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 22, gap: 4, width: '100%', maxWidth: 520, alignSelf: 'center' },
});
