// Grassy design tokens — dark forest, frosted glass, chartreuse glow.
export const colors = {
  ink: '#07100A', // deepest forest
  forest: '#0D1A11',
  moss: '#1F3322',
  fern: '#3E5C3A',
  sage: '#8FA680',
  mist: '#C9D4C0',
  cream: '#F1F0E4',
  paper: '#F6F5EC',
  lime: '#DDF57E', // chartreuse accent (poster type, active states)
  glow: '#EEFFB0',
  petal: '#F08A5D', // tiny warm accent, used sparingly
  danger: '#FF8A7A',
  text: '#F1F0E4',
  textDim: 'rgba(241,240,228,0.62)',
  textFaint: 'rgba(241,240,228,0.38)',
  hairline: 'rgba(241,240,228,0.14)',
  glassFill: 'rgba(30,48,34,0.28)',
};

export const fonts = {
  display: 'Fraunces_300Light',
  displayItalic: 'Fraunces_300Light_Italic',
  displayRegular: 'Fraunces_400Regular',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  mono: 'SpaceGrotesk_400Regular',
  monoMedium: 'SpaceGrotesk_500Medium',
};

export const radius = { sm: 14, md: 22, lg: 30, pill: 999 };

export function formatDuration(totalSeconds: number, withSeconds = true) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  if (!withSeconds) return h > 0 ? `${h}h ${mm}m` : `${m}m`;
  return `${h}:${mm}:${ss}`;
}

export function formatShort(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
