import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, RadialGradient, Stop, Circle, Path, G, Ellipse } from 'react-native-svg';
import { colors } from '@/lib/theme';

type Variant = 'forest' | 'mist' | 'meadow';

/** Full-screen atmospheric background: dark forest, bokeh light, a mossy hill and drifting specks. */
export function Backdrop({ variant = 'forest', hill = true, specks = true }: { variant?: Variant; hill?: boolean; specks?: boolean }) {
  const { width, height } = Dimensions.get('window');
  const w = Math.min(width, 500);

  const gradient: [string, string, string] =
    variant === 'mist'
      ? ['#DCE3D6', '#C3CFBC', '#A9B9A1']
      : variant === 'meadow'
        ? ['#12261A', '#1B3A22', '#0B160E']
        : ['#0E1C13', '#0A150D', '#050B07'];

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={gradient} style={StyleSheet.absoluteFill} />
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="shaft" cx="50%" cy="0%" r="70%">
            <Stop offset="0" stopColor={variant === 'mist' ? '#FFFFFF' : '#CFE8A0'} stopOpacity={variant === 'mist' ? 0.7 : 0.22} />
            <Stop offset="1" stopColor="#000" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="bokeh" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={colors.glow} stopOpacity="0.55" />
            <Stop offset="1" stopColor={colors.glow} stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="leafShade" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#2F5A2C" stopOpacity="0.85" />
            <Stop offset="1" stopColor="#2F5A2C" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Ellipse cx="55%" cy="-5%" rx="75%" ry="60%" fill="url(#shaft)" />
        {variant !== 'mist' && (
          <G>
            <Circle cx="12%" cy="18%" r="46" fill="url(#bokeh)" opacity={0.5} />
            <Circle cx="86%" cy="12%" r="30" fill="url(#bokeh)" opacity={0.6} />
            <Circle cx="70%" cy="34%" r="70" fill="url(#bokeh)" opacity={0.18} />
            <Circle cx="24%" cy="44%" r="22" fill="url(#bokeh)" opacity={0.35} />
          </G>
        )}
        {variant === 'mist' && (
          <G>
            <Circle cx="18%" cy="30%" r="160" fill="url(#leafShade)" opacity={0.5} />
            <Circle cx="90%" cy="62%" r="190" fill="url(#leafShade)" opacity={0.45} />
            <Circle cx="40%" cy="95%" r="170" fill="url(#leafShade)" opacity={0.35} />
          </G>
        )}
      </Svg>
      {hill && variant !== 'mist' && <MossHill width={width} height={height} />}
      {specks && variant !== 'mist' && <Specks count={w > 400 ? 14 : 10} />}
    </View>
  );
}

/** Soft mossy hill silhouette with grass blades along the ridge. */
function MossHill({ width, height }: { width: number; height: number }) {
  const blades = useMemo(() => {
    const out: string[] = [];
    let seed = 7;
    const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 70; i++) {
      const x = (i / 70) * 100 + rand() * 1.5;
      const ridge = 30 + Math.sin((x / 100) * Math.PI * 1.6 + 0.6) * 10;
      const h = 4 + rand() * 9;
      const lean = (rand() - 0.5) * 3;
      out.push(`M${x - 0.6} ${ridge + 2} Q${x + lean * 0.4} ${ridge - h * 0.5} ${x + lean} ${ridge - h} Q${x + 0.2} ${ridge - h * 0.4} ${x + 0.6} ${ridge + 2} Z`);
    }
    return out;
  }, []);
  const hillH = Math.min(height * 0.32, 300);
  return (
    <Svg width={width} height={hillH} viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0 }}>
      <Defs>
        <RadialGradient id="hillFill" cx="50%" cy="20%" r="80%">
          <Stop offset="0" stopColor="#4C7A35" stopOpacity="0.95" />
          <Stop offset="0.6" stopColor="#24401F" stopOpacity="1" />
          <Stop offset="1" stopColor="#0D1A0F" stopOpacity="1" />
        </RadialGradient>
      </Defs>
      <G opacity={0.9}>
        {blades.map((d, i) => (
          <Path key={i} d={d} fill={i % 3 === 0 ? '#7FA94F' : i % 3 === 1 ? '#557F38' : '#3B6129'} />
        ))}
      </G>
      <Path d="M0 34 C 15 22, 30 24, 45 30 S 75 40, 100 26 L100 60 L0 60 Z" fill="url(#hillFill)" />
    </Svg>
  );
}

/** Slowly drifting glowing specks (pollen / fireflies). */
function Specks({ count }: { count: number }) {
  const { width, height } = Dimensions.get('window');
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i * 37) % 100) / 100,
        y: ((i * 53) % 70) / 100 + 0.1,
        size: 2 + ((i * 7) % 4),
        dur: 5000 + ((i * 911) % 5000),
        warm: i % 5 === 0,
      })),
    [count]
  );
  return (
    <>
      {items.map((s, i) => (
        <Speck key={i} {...s} W={width} H={height} />
      ))}
    </>
  );
}

function Speck({ x, y, size, dur, warm, W, H }: { x: number; y: number; size: number; dur: number; warm: boolean; W: number; H: number }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(t, { toValue: 1, duration: dur, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(t, { toValue: 0, duration: dur, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [t, dur]);
  const translateY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -24] });
  const translateX = t.interpolate({ inputRange: [0, 1], outputRange: [0, 10] });
  const opacity = t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.25, 0.9, 0.35] });
  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: x * W,
        top: y * H,
        width: size,
        height: size,
        borderRadius: size,
        backgroundColor: warm ? colors.petal : colors.glow,
        opacity,
        shadowColor: warm ? colors.petal : colors.glow,
        shadowOpacity: 0.9,
        shadowRadius: 6,
        transform: [{ translateY }, { translateX }],
      }}
    />
  );
}
