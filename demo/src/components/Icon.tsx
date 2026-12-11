import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors } from '@/lib/theme';

export type IconName =
  | 'sprout' | 'lawn' | 'groups' | 'you' | 'gear' | 'nfc' | 'lock' | 'unlock' | 'plus' | 'chevron' | 'back'
  | 'close' | 'flame' | 'bell' | 'shield' | 'tag' | 'apple' | 'google' | 'mail' | 'check' | 'share' | 'list' | 'hill' | 'link' | 'alert';

export function Icon({ name, size = 22, color = colors.text, stroke = 1.6 }: { name: IconName; size?: number; color?: string; stroke?: number }) {
  const p = { stroke: color, strokeWidth: stroke, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <View style={{ width: size, height: size }}>
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'sprout' && (<><Path {...p} d="M12 21v-9" /><Path {...p} d="M12 12c0-4 3-6 7-6 0 4-3 6-7 6Z" /><Path {...p} d="M12 14c0-3-2.5-5-6-5 0 3 2.5 5 6 5Z" /></>)}
      {name === 'lawn' && (<><Path {...p} d="M3 20c3-6 6-8 9-8s6 2 9 8" /><Path {...p} d="M7 15l-1-4M11 13l0-5M15 13l1-4M18 16l2-3" /></>)}
      {name === 'groups' && (<><Circle {...p} cx="9" cy="9" r="3.2" /><Circle {...p} cx="17" cy="10" r="2.4" /><Path {...p} d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5" /><Path {...p} d="M15 14.8c2.2-.3 4.2.9 5 3.7" /></>)}
      {name === 'you' && (<><Circle {...p} cx="12" cy="8.5" r="3.5" /><Path {...p} d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5" /></>)}
      {name === 'gear' && (<><Circle {...p} cx="12" cy="12" r="3" /><Path {...p} d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" /></>)}
      {name === 'nfc' && (<><Path {...p} d="M8 7a7 7 0 0 1 0 10" /><Path {...p} d="M11.5 4.5a11 11 0 0 1 0 15" /><Path {...p} d="M4.5 9.5a3.5 3.5 0 0 1 0 5" /><Path {...p} d="M15 2a14.5 14.5 0 0 1 0 20" /></>)}
      {name === 'lock' && (<><Rect {...p} x="5" y="11" width="14" height="9" rx="2.5" /><Path {...p} d="M8 11V8a4 4 0 0 1 8 0v3" /></>)}
      {name === 'unlock' && (<><Rect {...p} x="5" y="11" width="14" height="9" rx="2.5" /><Path {...p} d="M8 11V8a4 4 0 0 1 7.6-1.7" /></>)}
      {name === 'plus' && <Path {...p} d="M12 5v14M5 12h14" />}
      {name === 'chevron' && <Path {...p} d="M9 6l6 6-6 6" />}
      {name === 'back' && <Path {...p} d="M15 6l-6 6 6 6" />}
      {name === 'close' && <Path {...p} d="M6 6l12 12M18 6L6 18" />}
      {name === 'check' && <Path {...p} d="M5 12.5l4.5 4.5L19 7.5" />}
      {name === 'flame' && <Path {...p} d="M12 21c-3.5 0-6-2.4-6-5.6 0-3.4 2.6-5 3.6-8.4 1.9 1.3 2.6 3 2.6 4.6 1-.6 1.7-1.7 1.9-3 2 1.6 3.9 4 3.9 6.8 0 3.2-2.5 5.6-6 5.6Z" />}
      {name === 'bell' && (<><Path {...p} d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Z" /><Path {...p} d="M10 20.5a2 2 0 0 0 4 0" /></>)}
      {name === 'shield' && <Path {...p} d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />}
      {name === 'tag' && (<><Rect {...p} x="4" y="4" width="16" height="16" rx="8" /><Circle {...p} cx="12" cy="12" r="3" /></>)}
      {name === 'apple' && <Path fill={color} d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.7ZM14.1 5.8c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3Z" />}
      {name === 'google' && (<><Path {...p} d="M20 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.5a4 4 0 0 1-1.7 2.6" /><Path {...p} d="M14.8 16.4A6 6 0 1 1 16 7.8" /></>)}
      {name === 'mail' && (<><Rect {...p} x="3.5" y="6" width="17" height="12" rx="2.5" /><Path {...p} d="M4 7l8 6 8-6" /></>)}
      {name === 'share' && (<><Path {...p} d="M12 15V4M8 8l4-4 4 4" /><Path {...p} d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></>)}
      {name === 'list' && <Path {...p} d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01" />}
      {name === 'hill' && (<><Path {...p} d="M2 19c4-7 7-9 10-9s6 2 10 9" /><Circle {...p} cx="17" cy="6" r="2" /></>)}
      {name === 'link' && (<><Path {...p} d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><Path {...p} d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>)}
      {name === 'alert' && (<><Path {...p} d="M12 4l9 16H3l9-16Z" /><Path {...p} d="M12 10v4M12 17h.01" /></>)}
    </Svg>
    </View>
  );
}
