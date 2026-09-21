import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, statusColors } from '../theme';

// Draws a filled track plus a thin marker showing where the pass threshold
// sits, so the number and the goal are visible at a glance.
export default function ProgressBar({ value, threshold, status = 'safe' }) {
  const clamped = Math.max(0, Math.min(100, value));
  const { fg } = statusColors(status);

  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${clamped}%`, backgroundColor: fg }]} />
      {threshold !== undefined && (
        <View style={[styles.marker, { left: `${threshold}%` }]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.line,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  fill: { height: 10, borderRadius: 5 },
  marker: {
    position: 'absolute',
    width: 2,
    height: 10,
    backgroundColor: colors.ink,
    opacity: 0.55,
  },
});
