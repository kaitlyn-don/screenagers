import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Face, Mood } from './Face';
import { SPECIES, SpeciesId } from '@/lib/plants';

/**
 * Plant creatures: real plant shapes (stem, leaves) with the face on the flower.
 * Stages wake the flower up: 0 seed (asleep) → 1 sprout (sleepy) → 2 bud (peeking) → 3 bloom (awake + glow).
 * Mushroom and cactus have no flower, so their face is on the stalk / body.
 */
export function Plant({ species, stage, size = 80, mood = 'happy' }: { species: SpeciesId; stage: 0 | 1 | 2 | 3; size?: number; mood?: Mood }) {
  const sleepy = mood === 'sleepy';
  const awakeMood: Mood = sleepy ? 'sleepy' : mood;
  const tilt = sleepy ? -14 : 0;

  let body: React.ReactNode;
  let glowAt: [number, number] = [50, 42];
  if (species === 'mushroom') {
    const r = mushroom(stage, awakeMood);
    body = r.node;
    glowAt = r.glow;
  } else if (species === 'cactus') {
    const r = cactus(stage, awakeMood);
    body = r.node;
    glowAt = r.glow;
  } else {
    body = flower(species, stage, awakeMood);
  }

  return (
    // wrapped in a View so it stacks above glass blur layers on web
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id={`ph-${species}`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={species === 'moonflower' ? '#CFE3FF' : '#FFF6C8'} stopOpacity="0.75" />
            <Stop offset="1" stopColor="#FFF6C8" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        {stage === 3 && <Circle cx={glowAt[0]} cy={glowAt[1]} r={40} fill={`url(#ph-${species})`} />}
        <Ellipse cx={50} cy={92} rx={stage === 0 ? 20 : 16} ry={3.2} fill="#000" opacity={0.2} />
        <G transform={`rotate(${tilt} 50 90)`}>{body}</G>
        {/* soil mound */}
        <Path d={stage === 0 ? 'M28 93 Q50 76 72 93 Z' : 'M38 93 Q50 86 62 93 Z'} fill="#6B4A2E" />
        {stage === 3 && species === 'moonflower' && <Sparkles />}
      </Svg>
    </View>
  );
}

const STEM = '#5E9E45';
const LEAF = '#74B552';
const G0 = 90; // ground line

function leaf(x: number, y: number, dir: 1 | -1, len: number) {
  return `M${x} ${y} Q${x + dir * len * 0.5} ${y - len * 0.6} ${x + dir * len} ${y - len * 0.25} Q${x + dir * len * 0.5} ${y + len * 0.15} ${x} ${y} Z`;
}

function Stem({ top, leaves }: { top: number; leaves: [number, 1 | -1, number][] }) {
  return (
    <G>
      <Path d={`M50 ${G0} Q47 ${(G0 + top) / 2} 50 ${top}`} stroke={STEM} strokeWidth={3.4} strokeLinecap="round" fill="none" />
      {leaves.map(([y, dir, len], i) => (
        <Path key={i} d={leaf(49, y, dir, len)} fill={LEAF} />
      ))}
    </G>
  );
}

function Seed({ color = '#B98B5E' }: { color?: string }) {
  return (
    <G>
      <Ellipse cx={50} cy={83} rx={10} ry={8.5} fill={color} />
      <Ellipse cx={46.5} cy={79.5} rx={3} ry={2} fill="#FFFFFF" opacity={0.25} />
      <Face cx={50} cy={82} k={0.36} mood="sleepy" />
    </G>
  );
}

function Highlight({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" opacity={0.28} />;
}

function Petals({ cx, cy, r, n, rx, ry, color, offset = 0, stroke }: { cx: number; cy: number; r: number; n: number; rx: number; ry: number; color: string; offset?: number; stroke?: string }) {
  return (
    <G>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * 360 + offset;
        return <Ellipse key={i} cx={cx} cy={cy - r} rx={rx} ry={ry} fill={color} stroke={stroke} strokeWidth={stroke ? 0.6 : 0} transform={`rotate(${a} ${cx} ${cy})`} />;
      })}
    </G>
  );
}

function flower(species: SpeciesId, stage: 0 | 1 | 2 | 3, mood: Mood) {
  const sp = SPECIES[species];
  if (stage === 0) return <Seed />;
  if (stage === 1) {
    return (
      <G>
        <Stem top={70} leaves={[[80, 1, 13]]} />
        <Circle cx={50} cy={64} r={9} fill="#8CC965" />
        <Highlight cx={47} cy={60.5} rx={3} ry={2} />
        <Face cx={50} cy={64} k={0.36} mood="sleepy" />
      </G>
    );
  }
  if (stage === 2) {
    const budFill = species === 'daisy' || species === 'moonflower' ? '#F3EFE2' : species === 'sunflower' || species === 'goldsun' ? '#E9C54A' : sp.accent;
    return (
      <G>
        <Stem top={60} leaves={[[82, -1, 16], [73, 1, 15]]} />
        <Path d="M50 30 C 64 38, 64 56, 50 60 C 36 56, 36 38, 50 30 Z" fill={budFill} />
        <Path d="M38 54 Q44 62 50 60 Q56 62 62 54 Q56 58 50 57 Q44 58 38 54 Z" fill={LEAF} />
        <Highlight cx={45} cy={39} rx={3.5} ry={5} />
        <Face cx={50} cy={47} k={0.46} mood={mood === 'happy' ? 'happy' : mood} />
      </G>
    );
  }
  // bloom
  const stem = <Stem top={58} leaves={[[84, -1, 18], [74, 1, 17]]} />;
  switch (species) {
    case 'daisy':
      return (
        <G>
          {stem}
          <Petals cx={50} cy={40} r={18} n={12} rx={6} ry={10} color="#FFFFFF" stroke="#E6DFC9" />
          <Circle cx={50} cy={40} r={15} fill="#F6C83E" />
          <Highlight cx={45} cy={34} rx={4.5} ry={3} />
          <Face cx={50} cy={40} k={0.58} mood={mood} />
        </G>
      );
    case 'tulip':
      return (
        <G>
          {stem}
          <Path d="M28 22 L39 33 L50 17 L61 33 L72 22 Q76 54 50 64 Q24 54 28 22 Z" fill={sp.accent} />
          <Path d="M39 33 L50 17 L61 33 Q50 28 39 33 Z" fill="#F07BA4" />
          <Highlight cx={38} cy={38} rx={3.5} ry={6} />
          <Face cx={50} cy={45} k={0.62} mood={mood} />
        </G>
      );
    case 'sunflower':
    case 'goldsun': {
      const gold = species === 'goldsun';
      return (
        <G>
          {stem}
          <Petals cx={50} cy={40} r={22} n={16} rx={6.5} ry={11} color={gold ? '#F2A01C' : '#E9B22E'} offset={11} />
          <Petals cx={50} cy={40} r={21} n={16} rx={6} ry={10.5} color={sp.accent} />
          <Circle cx={50} cy={40} r={17} fill={gold ? '#CC9440' : '#B97A3E'} />
          <Highlight cx={44} cy={33} rx={5} ry={3} />
          <Face cx={50} cy={40} k={0.66} mood={mood} />
          {gold && <Path d="M40 13 L43 5 L47 11 L50 3 L53 11 L57 5 L60 13 Z" fill="#FFD54A" stroke="#C99A1A" strokeWidth={0.8} strokeLinejoin="round" />}
        </G>
      );
    }
    case 'lavender':
      return (
        <G>
          {stem}
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            return <Circle key={i} cx={50 + Math.cos(a) * 13} cy={38 + Math.sin(a) * 22} r={4.2} fill={i % 2 ? '#8E6CC9' : '#7A58B8'} />;
          })}
          <Ellipse cx={50} cy={38} rx={13} ry={22} fill="#A688D8" />
          <Highlight cx={45} cy={26} rx={3} ry={5} />
          <Face cx={50} cy={42} k={0.5} mood={mood} />
        </G>
      );
    case 'moonflower':
      return (
        <G>
          {stem}
          <Petals cx={50} cy={40} r={16} n={5} rx={11} ry={13} color="#FFFFFF" stroke="#DCE6F7" />
          <Circle cx={50} cy={40} r={13} fill="#DCE6F7" />
          <Highlight cx={46} cy={35} rx={4} ry={2.6} />
          <Face cx={50} cy={40} k={0.5} mood={mood} />
        </G>
      );
    default:
      return null;
  }
}

function mushroom(stage: 0 | 1 | 2 | 3, mood: Mood): { node: React.ReactNode; glow: [number, number] } {
  const dims = [
    { w: 12, h: 10, cap: 18, k: 0.3 },
    { w: 16, h: 15, cap: 26, k: 0.38 },
    { w: 22, h: 22, cap: 38, k: 0.5 },
    { w: 30, h: 30, cap: 56, k: 0.66 },
  ][stage];
  const top = G0 - dims.h;
  const capH = dims.cap * 0.48;
  const capColor = stage === 3 ? '#D9534F' : stage === 2 ? '#B0604E' : '#9A6B4E';
  const node = (
    <G>
      <Rect x={50 - dims.w / 2} y={top} width={dims.w} height={dims.h + 2} rx={dims.w * 0.42} fill="#F0E4CF" />
      <Path d={`M${50 - dims.cap / 2} ${top + 3} Q${50 - dims.cap / 2} ${top - capH} 50 ${top - capH} Q${50 + dims.cap / 2} ${top - capH} ${50 + dims.cap / 2} ${top + 3} Q50 ${top + 6} ${50 - dims.cap / 2} ${top + 3} Z`} fill={capColor} />
      {stage === 3 && (
        <G fill="#FFF4E6">
          <Circle cx={36} cy={top - capH * 0.45} r={3.6} />
          <Circle cx={53} cy={top - capH * 0.72} r={3} />
          <Circle cx={66} cy={top - capH * 0.3} r={2.6} />
        </G>
      )}
      <Highlight cx={50 - dims.cap * 0.22} cy={top - capH * 0.55} rx={dims.cap * 0.08} ry={capH * 0.12} />
      <Face cx={50} cy={top + dims.h * 0.5} k={dims.k} mood={stage <= 1 ? 'sleepy' : mood} />
    </G>
  );
  return { node, glow: [50, top] };
}

function cactus(stage: 0 | 1 | 2 | 3, mood: Mood): { node: React.ReactNode; glow: [number, number] } {
  if (stage === 0) return { node: <Seed color="#7FB77E" />, glow: [50, 80] };
  const d = [null, { w: 16, h: 18, k: 0.38 }, { w: 24, h: 32, k: 0.5 }, { w: 30, h: 44, k: 0.6 }][stage]!;
  const top = G0 - d.h;
  const body = '#79B479';
  const faceMood: Mood = stage === 1 ? 'sleepy' : mood === 'happy' ? 'grumpy' : mood;
  const node = (
    <G>
      {stage >= 2 && <Rect x={50 + d.w / 2 - 3} y={top + d.h * 0.3} width={10} height={d.h * 0.28} rx={5} fill={body} />}
      {stage >= 2 && <Rect x={50 + d.w / 2 + 1} y={top + d.h * 0.08} width={8} height={d.h * 0.4} rx={4} fill={body} />}
      {stage === 3 && <Rect x={50 - d.w / 2 - 7} y={top + d.h * 0.45} width={10} height={d.h * 0.22} rx={5} fill={body} />}
      {stage === 3 && <Rect x={50 - d.w / 2 - 9} y={top + d.h * 0.25} width={8} height={d.h * 0.35} rx={4} fill={body} />}
      <Rect x={50 - d.w / 2} y={top} width={d.w} height={d.h + 2} rx={d.w / 2} fill={body} />
      <G stroke="#5E9B5E" strokeWidth={0.8} opacity={0.6}>
        <Path d={`M${50 - d.w * 0.22} ${top + 5} L${50 - d.w * 0.22} ${G0 - 2}`} />
        <Path d={`M${50 + d.w * 0.22} ${top + 5} L${50 + d.w * 0.22} ${G0 - 2}`} />
      </G>
      <G stroke="#EEF5DE" strokeWidth={1} strokeLinecap="round">
        <Path d={`M${50 - d.w / 2} ${top + d.h * 0.3} l-3 -1.5`} />
        <Path d={`M${50 + d.w / 2} ${top + d.h * 0.62} l3 -1.5`} />
        <Path d={`M${50 - d.w / 2} ${top + d.h * 0.7} l-3 -1.5`} />
      </G>
      <Highlight cx={50 - d.w * 0.2} cy={top + d.h * 0.2} rx={2.2} ry={4} />
      <Face cx={50} cy={top + d.h * 0.45} k={d.k} mood={faceMood} />
      {stage === 3 && (
        <G>
          <Petals cx={50} cy={top - 1} r={4.5} n={5} rx={3.5} ry={5} color="#F28DB2" />
          <Circle cx={50} cy={top - 1} r={2.6} fill="#F6C83E" />
        </G>
      )}
    </G>
  );
  return { node, glow: [50, top + d.h * 0.4] };
}

function Sparkles() {
  return (
    <G fill="#EAF3FF">
      <Path d="M16 26 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z" />
      <Path d="M84 18 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1 Z" />
      <Path d="M86 56 l1 2.5 2.5 1 -2.5 1 -1 2.5 -1 -2.5 -2.5 -1 2.5 -1 Z" />
    </G>
  );
}
