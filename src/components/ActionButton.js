import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme';

// variant controls the look: 'solid' for primary actions, 'ghost' for
// secondary ones, 'danger' for destructive ones.
export default function ActionButton({ label, onPress, variant = 'solid', disabled }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
      style={[styles.base, styles[variant], disabled && styles.disabled]}
    >
      <Text style={[styles.text, variant === 'solid' ? styles.textSolid : styles.textQuiet]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 10,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.sm,
    alignItems: 'center',
    borderWidth: 1,
  },
  solid: { backgroundColor: colors.ink, borderColor: colors.ink },
  ghost: { backgroundColor: colors.surface, borderColor: colors.line },
  danger: { backgroundColor: colors.dangerTint, borderColor: colors.dangerTint },
  disabled: { opacity: 0.45 },
  text: { fontSize: 13, fontWeight: '700' },
  textSolid: { color: '#FFFFFF' },
  textQuiet: { color: colors.ink },
});
