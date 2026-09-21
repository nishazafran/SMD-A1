import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, text } from '../theme';

// Card uses props.children, so any content can be wrapped in the same
// surface. This is the main reason the app has no duplicated styling.
export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ title, hint }) {
  return (
    <View style={styles.titleRow}>
      <Text style={text.section}>{title}</Text>
      {hint ? <Text style={text.small}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
});
