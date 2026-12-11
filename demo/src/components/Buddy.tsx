import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Stop } from 'react-native-svg';

/**
 * The grass buddy: a little mossy tuft creature (original character).
 * growth 0..1 makes the grass on its head taller and fuller.
 */
export function Buddy({
  size = 120,
  hue = '#9BD46A',
  growth = 0.4,
  mood = 'happy',
  glow = false,
  bob = true,
}: {
  size?: number;
  hue?: string;
  growth?: number;
  mood?: 'happy' | 'sleepy' | 'surprised';
  glow?: boolean;
  bob?: boolean;
}) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!bob) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(t, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(t, { toValue: 0, duration: 1800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [bob, t]);

  const blades = useMemo(() => {
    const n = Math.round(5 + growth * 9);
    const out: { d: string; shade: number }[] = [];
    for (let i = 0; i < n; i++) {
      const x = 32 + (i / (n - 1)) * 36;
      const center = 1 - Math.abs(x - 50) / 20;
      const h = (8 + growth * 22) * (0.6 + center * 0.5) * (i % 2 ? 0.85 : 1);
      const lean = (x - 50) * 0.35 + (i % 3 === 0 ? 3 : -2);
      const base = 44 - center * 4;
      out.push({ d: `M${x - 2.4} ${base + 4} Q${x + lean * 0.3} ${base - h * 0.6} ${x + lean} ${base - h} Q${x + 1} ${base - h * 0.45} ${x + 2.4} ${base + 4} Z`, shade: i % 3 });
    }
    return out;
  }, [growth]);

  const translateY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.04] });
  const scaleY = t.interpolate({ inputRange: [0, 1], outputRange: [1, 1.02] });

  return (
    <View style={{ width: size, height: size }}>
      <Animated.View style={{ width: size, height: size, transform: [{ translateY }, { scaleY }] }}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Defs>
            <RadialGradient id="body" cx="40%" cy="35%" r="70%">
              <Stop offset="0" stopColor={lighten(hue, 0.35)} />
              <Stop offset="0.55" stopColor={hue} />
              <Stop offset="1" stopColor={darken(hue, 0.45)} />
            </RadialGradient>
            <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor="#EEFFB0" stopOpacity="0.65" />
              <Stop offset="1" stopColor="#EEFFB0" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          {glow && <Circle cx="50" cy="58" r="48" fill="url(#halo)" />}
          <Ellipse cx="50" cy="92" rx="26" ry="4" fill="#000" opacity={0.25} />
          <G>
            {blades.map((b, i) => (
              <Path key={i} d={b.d} fill={b.shade === 0 ? darken(hue, 0.2) : b.shade === 1 ? hue : lighten(hue, 0.15)} />
            ))}
          </G>
          {/* body */}
          <Path d="M18 66 C 18 46, 32 38, 50 38 C 68 38, 82 46, 82 66 C 82 82, 70 90, 50 90 C 30 90, 18 82, 18 66 Z" fill="url(#body)" />
          {/* fuzzy texture dots */}
          <G opacity={0.18} fill="#FFFFFF">
            <Circle cx="34" cy="52" r="1.2" />
            <Circle cx="64" cy="50" r="1" />
            <Circle cx="72" cy="64" r="1.3" />
            <Circle cx="28" cy="70" r="1" />
            <Circle cx="56" cy="82" r="1.1" />
          </G>
          {/* face */}
          {mood === 'sleepy' ? (
            <G stroke="#13230F" strokeWidth={2.2} strokeLinecap="round" fill="none">
              <Path d="M37 64 Q41 67 45 64" />
              <Path d="M55 64 Q59 67 63 64" />
            </G>
          ) : mood === 'surprised' ? (
            <G fill="#13230F">
              <Circle cx="41" cy="63" r="3.4" />
              <Circle cx="59" cy="63" r="3.4" />
              <Circle cx="42.2" cy="61.8" r="1" fill="#fff" />
              <Circle cx="60.2" cy="61.8" r="1" fill="#fff" />
            </G>
          ) : (
            <G fill="#13230F">
              <Ellipse cx="41" cy="63" rx="2.6" ry="3.3" />
              <Ellipse cx="59" cy="63" rx="2.6" ry="3.3" />
              <Circle cx="42" cy="61.8" r="0.9" fill="#fff" />
              <Circle cx="60" cy="61.8" r="0.9" fill="#fff" />
            </G>
          )}
          <Ellipse cx="34" cy="71" rx="4" ry="2.2" fill="#F08A5D" opacity={0.35} />
          <Ellipse cx="66" cy="71" rx="4" ry="2.2" fill="#F08A5D" opacity={0.35} />
          {mood === 'surprised' ? (
            <Ellipse cx="50" cy="73" rx="2.2" ry="2.6" fill="#13230F" />
          ) : (
            <Path d="M46 71 Q50 74.5 54 71" stroke="#13230F" strokeWidth={1.8} strokeLinecap="round" fill="none" />
          )}
        </Svg>
      </Animated.View>
    </View>
  );
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(r: number, g: number, b: number) {
  return '#' + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
}
function lighten(hex: string, amt: number) {
  const [r, g, b] = hexToRgb(hex);
  return rgbToHex(r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt);
}
function darken(hex: string, amt: number) {
  const [r, g, b] = hexToRgb(hex);
  return rgbToHex(r * (1 - amt), g * (1 - amt), b * (1 - amt));
}
