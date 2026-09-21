// theme.js — one place for colours, spacing and text sizes.
// Keeping them here means every component looks consistent and a single
// edit changes the whole app.

export const colors = {
  canvas: '#EEF1F6',
  surface: '#FFFFFF',
  ink: '#16233A',
  inkSoft: '#5A6784',
  line: '#DCE2EC',

  // "Signal" palette — this app is about risk, so colour carries meaning.
  safe: '#0F766E',
  safeTint: '#DCF2EF',
  warn: '#B45309',
  warnTint: '#FDF0DC',
  danger: '#B42318',
  dangerTint: '#FBE4E2',

  accent: '#4C3BCF',
  accentTint: '#E6E3FA',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

export const radius = { sm: 8, md: 14, lg: 20 };

export const text = {
  title: { fontSize: 22, fontWeight: '700', color: colors.ink },
  section: { fontSize: 16, fontWeight: '700', color: colors.ink },
  body: { fontSize: 14, color: colors.ink },
  small: { fontSize: 12, color: colors.inkSoft },
};

// Shared configuration object for every react-native-chart-kit chart.
export const chartConfig = {
  backgroundGradientFrom: colors.surface,
  backgroundGradientTo: colors.surface,
  decimalPlaces: 1,
  color: (opacity = 1) => `rgba(76, 59, 207, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(90, 103, 132, ${opacity})`,
  propsForDots: { r: '4', strokeWidth: '2', stroke: colors.accent },
  propsForBackgroundLines: { stroke: colors.line },
  barPercentage: 0.6,
};

// Maps a status string to its colour pair. Used by several components,
// so it lives here instead of being copy-pasted.
export function statusColors(status) {
  if (status === 'safe') return { fg: colors.safe, bg: colors.safeTint };
  if (status === 'warning') return { fg: colors.warn, bg: colors.warnTint };
  return { fg: colors.danger, bg: colors.dangerTint };
}
