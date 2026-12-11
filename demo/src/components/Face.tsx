import React from 'react';
import { Circle, Ellipse, G, Path } from 'react-native-svg';

export type Mood = 'happy' | 'sleepy' | 'surprised' | 'grumpy';

/** The shared Sir Moss face: dot eyes, blush, tiny mouth. cx/cy = face center, k = scale. */
export function Face({ cx, cy, k, mood = 'happy' }: { cx: number; cy: number; k: number; mood?: Mood }) {
  const ex = 9 * k;
  const ink = '#13230F';
  return (
    <G>
      {mood === 'sleepy' ? (
        <G stroke={ink} strokeWidth={2 * k} strokeLinecap="round" fill="none">
          <Path d={`M${cx - ex - 4 * k} ${cy} Q${cx - ex} ${cy + 3 * k} ${cx - ex + 4 * k} ${cy}`} />
          <Path d={`M${cx + ex - 4 * k} ${cy} Q${cx + ex} ${cy + 3 * k} ${cx + ex + 4 * k} ${cy}`} />
        </G>
      ) : mood === 'surprised' ? (
        <G fill={ink}>
          <Circle cx={cx - ex} cy={cy} r={3.2 * k} />
          <Circle cx={cx + ex} cy={cy} r={3.2 * k} />
          <Circle cx={cx - ex + 1.1 * k} cy={cy - 1.1 * k} r={0.9 * k} fill="#fff" />
          <Circle cx={cx + ex + 1.1 * k} cy={cy - 1.1 * k} r={0.9 * k} fill="#fff" />
        </G>
      ) : (
        <G fill={ink}>
          <Ellipse cx={cx - ex} cy={cy} rx={2.5 * k} ry={3.1 * k} />
          <Ellipse cx={cx + ex} cy={cy} rx={2.5 * k} ry={3.1 * k} />
          <Circle cx={cx - ex + 0.9 * k} cy={cy - 1.1 * k} r={0.85 * k} fill="#fff" />
          <Circle cx={cx + ex + 0.9 * k} cy={cy - 1.1 * k} r={0.85 * k} fill="#fff" />
          {mood === 'grumpy' && (
            <G stroke={ink} strokeWidth={1.6 * k} strokeLinecap="round">
              <Path d={`M${cx - ex - 3.5 * k} ${cy - 6 * k} L${cx - ex + 3 * k} ${cy - 4.2 * k}`} />
              <Path d={`M${cx + ex + 3.5 * k} ${cy - 6 * k} L${cx + ex - 3 * k} ${cy - 4.2 * k}`} />
            </G>
          )}
        </G>
      )}
      <Ellipse cx={cx - ex - 6 * k} cy={cy + 7 * k} rx={3.8 * k} ry={2.1 * k} fill="#F08A5D" opacity={0.35} />
      <Ellipse cx={cx + ex + 6 * k} cy={cy + 7 * k} rx={3.8 * k} ry={2.1 * k} fill="#F08A5D" opacity={0.35} />
      {mood === 'surprised' ? (
        <Ellipse cx={cx} cy={cy + 8 * k} rx={2 * k} ry={2.4 * k} fill={ink} />
      ) : mood === 'grumpy' ? (
        <Path d={`M${cx - 3.5 * k} ${cy + 9 * k} L${cx + 3.5 * k} ${cy + 9 * k}`} stroke={ink} strokeWidth={1.7 * k} strokeLinecap="round" />
      ) : (
        <Path d={`M${cx - 4 * k} ${cy + 7.5 * k} Q${cx} ${cy + 11 * k} ${cx + 4 * k} ${cy + 7.5 * k}`} stroke={ink} strokeWidth={1.7 * k} strokeLinecap="round" fill="none" />
      )}
    </G>
  );
}
