import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient as SvgLinear, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Buddy } from './Buddy';
import { Plant } from './Plant';
import { Icon } from './Icon';
import type { Mood } from './Face';
import { Plot, SPECIES, stageOf } from '@/lib/plants';
import { colors } from '@/lib/theme';

// Where the 8 garden spots sit in the yard (fractions of width/height; y = plant's feet).
export const SPOTS: [number, number][] = [
  [0.16, 0.66], [0.38, 0.64], [0.62, 0.64], [0.84, 0.66],
  [0.12, 0.9], [0.36, 0.88], [0.64, 0.88], [0.88, 0.9],
];

/**
 * A little house with a front lawn and 8 garden spots.
 * health 0..1 controls how lush vs dry the grass is.
 */
export function Yard({
  width,
  plots,
  extraHours = 0,
  health = 0.8,
  houseColor = '#F1E6CF',
  mood = 'happy',
  sunny = false,
  onPlotPress,
  showSirMoss = true,
}: {
  width: number;
  plots: Plot[];
  extraHours?: number; // live growth during a session
  health?: number;
  houseColor?: string;
  mood?: Mood;
  sunny?: boolean;
  onPlotPress?: (i: number) => void;
  showSirMoss?: boolean;
}) {
  const H = width * 1.08;
  const plantSize = width * 0.22;
  return (
    <View style={{ width, height: H }}>
      <Scenery width={width} height={H} health={health} houseColor={houseColor} sunny={sunny} />
      {showSirMoss && (
        <View style={{ position: 'absolute', left: width * 0.04, top: H * 0.3 }}>
          <Buddy size={width * 0.2} growth={0.35 + health * 0.5} mood={mood === 'sleepy' ? 'sleepy' : 'happy'} glow={sunny} />
        </View>
      )}
      {SPOTS.map(([x, y], i) => {
        const p = plots[i];
        const left = x * width - plantSize / 2;
        const top = y * H - plantSize * 0.95;
        const content = p ? (
          <Plant species={p.species} stage={stageOf(p.progress + extraHours, SPECIES[p.species].hours)} size={plantSize} mood={mood} />
        ) : (
          <EmptySpot size={plantSize} editable={!!onPlotPress} />
        );
        return (
          <Pressable key={i} disabled={!onPlotPress} onPress={() => onPlotPress?.(i)} style={{ position: 'absolute', left, top, width: plantSize, height: plantSize }}>
            {content}
          </Pressable>
        );
      })}
    </View>
  );
}

function EmptySpot({ size, editable }: { size: number; editable: boolean }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end' }}>
      <Svg width={size} height={size * 0.3} viewBox="0 0 100 30" style={{ position: 'absolute', bottom: 0 }}>
        <Ellipse cx={50} cy={22} rx={34} ry={7} fill="#5A3E26" opacity={0.85} />
        <Ellipse cx={50} cy={20} rx={30} ry={5} fill="#6B4A2E" />
      </Svg>
      {editable && (
        <View style={styles.plus}>
          <Icon name="plus" size={12} color={colors.ink} stroke={2.4} />
        </View>
      )}
    </View>
  );
}

function Scenery({ width, height, health, houseColor, sunny }: { width: number; height: number; health: number; houseColor: string; sunny: boolean }) {
  const blades = useMemo(() => {
    const out: { d: string; c: number }[] = [];
    let seed = 3;
    const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const n = Math.round(60 + health * 90);
    for (let i = 0; i < n; i++) {
      const x = rand() * 100;
      const y = 46 + rand() * 54;
      const len = (1.6 + rand() * 2.6) * (0.6 + health * 0.6);
      const lean = (rand() - 0.5) * 1.6;
      out.push({ d: `M${x - 0.5} ${y} Q${x + lean * 0.3} ${y - len * 0.6} ${x + lean} ${y - len} Q${x + 0.2} ${y - len * 0.4} ${x + 0.5} ${y} Z`, c: Math.floor(rand() * 3) });
    }
    return out;
  }, [health]);
  const green = health > 0.5;
  const bladeColors = green ? ['#86B957', '#5E9140', '#A6CF6A'] : ['#B8B06A', '#9C9A5A', '#C9BE7A'];
  return (
    <Svg width={width} height={height} viewBox="0 0 100 108" preserveAspectRatio="none" style={StyleSheet.absoluteFill}>
      <Defs>
        <SvgLinear id="sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={sunny ? '#9FCB8C' : '#1E3524'} />
          <Stop offset="1" stopColor={sunny ? '#D8EBB8' : '#2B4A2E'} />
        </SvgLinear>
        <RadialGradient id="lawn" cx="50%" cy="10%" r="90%">
          <Stop offset="0" stopColor={green ? '#7FB24E' : '#A9A462'} />
          <Stop offset="0.7" stopColor={green ? '#4E8236' : '#7F7C47'} />
          <Stop offset="1" stopColor={green ? '#2F5A26' : '#5B5933'} />
        </RadialGradient>
        <RadialGradient id="win" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#FFF3C4" />
          <Stop offset="1" stopColor="#F5C86A" />
        </RadialGradient>
        <RadialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#FFF8D0" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#FFF8D0" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect x={0} y={0} width={100} height={108} fill="url(#sky)" />
      {sunny ? <Circle cx={86} cy={10} r={16} fill="url(#sunGlow)" /> : (
        <G fill="#EEFFB0" opacity={0.7}>
          <Circle cx={12} cy={8} r={0.6} /><Circle cx={30} cy={14} r={0.4} /><Circle cx={70} cy={6} r={0.5} /><Circle cx={90} cy={16} r={0.4} />
        </G>
      )}
      {/* back bushes */}
      <G fill={sunny ? '#6E9E52' : '#2E5130'}>
        <Circle cx={8} cy={40} r={9} /><Circle cx={20} cy={38} r={7} /><Circle cx={82} cy={39} r={8} /><Circle cx={94} cy={41} r={9} />
      </G>
      {/* house */}
      <G>
        <Rect x={64} y={14} width={6} height={12} rx={1} fill="#8E5A44" />
        <Path d="M28 30 L50 12 L72 30 Z" fill="#C46E52" stroke="#A85A42" strokeWidth={1.2} strokeLinejoin="round" />
        <Rect x={32} y={29} width={36} height={18} rx={2} fill={houseColor} />
        <Path d="M45 47 L45 38 Q50 33 55 38 L55 47 Z" fill="#6E8A52" />
        <Circle cx={53.3} cy={42} r={0.7} fill="#F6C83E" />
        <Circle cx={38.5} cy={37} r={3.6} fill="url(#win)" stroke="#8E5A44" strokeWidth={0.8} />
        <Path d="M38.5 33.4 L38.5 40.6 M34.9 37 L42.1 37" stroke="#8E5A44" strokeWidth={0.6} />
        <Rect x={58} y={34} width={7} height={6} rx={1} fill="url(#win)" stroke="#8E5A44" strokeWidth={0.8} />
        <Rect x={57.5} y={40} width={8} height={2} rx={1} fill="#7A9E5A" />
        <Circle cx={50} cy={22} r={2.4} fill="url(#win)" stroke="#8E5A44" strokeWidth={0.6} />
      </G>
      {/* lawn */}
      <Path d="M0 46 Q50 38 100 46 L100 108 L0 108 Z" fill="url(#lawn)" />
      {/* path to door */}
      <Path d="M46 47 L54 47 L60 108 L40 108 Z" fill="#C9B896" opacity={0.55} />
      <G>
        {blades.map((b, i) => (
          <Path key={i} d={b.d} fill={bladeColors[b.c]} />
        ))}
      </G>
    </Svg>
  );
}

const styles = StyleSheet.create({
  plus: { position: 'absolute', bottom: '18%', width: 20, height: 20, borderRadius: 10, backgroundColor: 'rgba(221,245,126,0.85)', alignItems: 'center', justifyContent: 'center' },
});
