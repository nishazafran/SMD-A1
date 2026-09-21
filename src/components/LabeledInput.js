import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme';

// Wraps TextInput so every field in the app gets the same label,
// error styling and helper text without repeating markup.
export default function LabeledInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  helper,
  keyboardType = 'default',
  maxLength,
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9AA5B8"
        keyboardType={keyboardType}
        maxLength={maxLength}
      />
      {/* Error wins over helper text — only one message is ever shown. */}
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : helper ? (
        <Text style={styles.helper}>{helper}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: spacing.md },
  label: { fontSize: 13, fontWeight: '600', color: colors.ink, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.ink,
    backgroundColor: colors.surface,
  },
  inputError: { borderColor: colors.danger, backgroundColor: colors.dangerTint },
  error: { fontSize: 12, color: colors.danger, marginTop: 4 },
  helper: { fontSize: 12, color: colors.inkSoft, marginTop: 4 },
});
