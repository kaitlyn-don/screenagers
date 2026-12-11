import React from 'react';
import { Platform, Pressable, StyleSheet, Text, TextProps, View, ViewStyle, StyleProp } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, radius } from '@/lib/theme';

/** Frosted "liquid glass" surface. */
export function Glass({
  children,
  style,
  intensity = 30,
  light = false,
  padded = true,
}: {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  light?: boolean;
  padded?: boolean;
}) {
  return (
    <View style={[styles.glassWrap, padded && { padding: 18 }, light && styles.glassLight, style]}>
      <BlurView
        intensity={intensity}
        tint={light ? 'light' : 'dark'}
        blurMethod={Platform.OS === 'android' ? 'dimezisBlurViewSdk31Plus' : undefined}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={light ? ['rgba(255,255,255,0.55)', 'rgba(255,255,255,0.18)'] : ['rgba(255,255,255,0.10)', 'rgba(255,255,255,0.02)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

type TP = TextProps & { color?: string; size?: number; style?: any; center?: boolean };

/** Big editorial serif (Fraunces). */
export function Display({ children, size = 40, italic, color = colors.text, style, center, ...rest }: TP & { italic?: boolean }) {
  return (
    <Text
      {...rest}
      style={[
        { fontFamily: italic ? fonts.displayItalic : fonts.display, fontSize: size, lineHeight: size * 1.05, color, letterSpacing: -size * 0.025 },
        center && { textAlign: 'center' },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

/** Poster micro-type: small caps-ish mono labels. */
export function Micro({ children, color = colors.textDim, size = 11, style, center, ...rest }: TP) {
  return (
    <Text
      {...rest}
      style={[{ fontFamily: fonts.monoMedium, fontSize: size, letterSpacing: 1.4, textTransform: 'uppercase', color }, center && { textAlign: 'center' }, style]}
    >
      {children}
    </Text>
  );
}

export function Body({ children, color = colors.textDim, size = 15, style, center, weight = 'regular', ...rest }: TP & { weight?: 'regular' | 'medium' | 'semi' }) {
  const fam = weight === 'semi' ? fonts.bodySemi : weight === 'medium' ? fonts.bodyMedium : fonts.body;
  return (
    <Text {...rest} style={[{ fontFamily: fam, fontSize: size, lineHeight: size * 1.45, color }, center && { textAlign: 'center' }, style]}>
      {children}
    </Text>
  );
}

/** Tabular numbers for timers. */
export function Num({ children, size = 18, color = colors.text, style }: TP) {
  return <Text style={[{ fontFamily: fonts.monoMedium, fontSize: size, color, fontVariant: ['tabular-nums'], letterSpacing: -0.5 }, style]}>{children}</Text>;
}

export function Button({
  label,
  onPress,
  kind = 'primary',
  icon,
  style,
  small,
}: {
  label: string;
  onPress?: () => void;
  kind?: 'primary' | 'glass' | 'ghost' | 'light' | 'dark';
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
}) {
  const content = (
    <View style={[styles.btnInner, small && { paddingVertical: 10, paddingHorizontal: 16 }]}>
      {icon}
      <Text
        style={{
          fontFamily: fonts.bodySemi,
          fontSize: small ? 14 : 16,
          color: kind === 'primary' ? colors.ink : kind === 'light' ? colors.ink : colors.text,
          letterSpacing: -0.2,
        }}
      >
        {label}
      </Text>
    </View>
  );
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, style]}>
      {kind === 'primary' ? (
        <View style={[styles.btn, { backgroundColor: colors.lime, shadowColor: colors.lime, shadowOpacity: 0.45, shadowRadius: 18, shadowOffset: { width: 0, height: 0 } }]}>{content}</View>
      ) : kind === 'light' ? (
        <View style={[styles.btn, { backgroundColor: colors.cream }]}>{content}</View>
      ) : kind === 'dark' ? (
        <View style={[styles.btn, { backgroundColor: colors.moss }]}>{content}</View>
      ) : kind === 'glass' ? (
        <Glass padded={false} style={[styles.btn, { borderRadius: radius.pill }]}>
          {content}
        </Glass>
      ) : (
        <View style={styles.btn}>{content}</View>
      )}
    </Pressable>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: radius.pill,
          backgroundColor: active ? colors.lime : 'rgba(241,240,228,0.07)',
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: active ? colors.lime : colors.hairline,
        }}
      >
        <Text style={{ fontFamily: fonts.bodyMedium, fontSize: 13, color: active ? colors.ink : colors.text }}>{label}</Text>
      </View>
    </Pressable>
  );
}

/** Small "coming later" marker so the demo is honest about MVP vs v2. */
export function LaterTag() {
  return (
    <View style={{ paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6, borderWidth: 1, borderColor: 'rgba(221,245,126,0.4)' }}>
      <Micro size={9} color={colors.lime}>
        v2
      </Micro>
    </View>
  );
}

export function Divider() {
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.hairline, marginVertical: 2 }} />;
}

export function Avatar({ name, hue, size = 36 }: { name: string; hue: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size, backgroundColor: hue, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: fonts.displayRegular, fontSize: size * 0.45, color: colors.ink }}>{name[0]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  glassWrap: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.glassFill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(241,240,228,0.22)',
  },
  glassLight: {
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderColor: 'rgba(255,255,255,0.7)',
  },
  btn: { borderRadius: radius.pill, overflow: 'hidden' },
  btnInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, paddingHorizontal: 24 },
});
