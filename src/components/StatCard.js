import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, statusColors } from '../theme';

export default function StatCard({ label, value, caption, status }) {
  const tint = status ? statusColors(status) : null;

  return (
    <View style={styles.tile}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, tint && { color: tint.fg }]}>{value}</Text>
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    marginRight: spacing.sm,
  },
  label: { fontSize: 12, color: colors.inkSoft },
  value: { fontSize: 24, fontWeight: '700', color: colors.ink, marginTop: 2 },
  caption: { fontSize: 11, color: colors.inkSoft, marginTop: 2 },
});
