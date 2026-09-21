import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme';

// Switching between views is done with plain state in App.js — no navigation
// library, no tab bar or drawer. This component just reports which option
// was pressed through the onChange callback prop.
export default function ViewSwitcher({ options, activeKey, onChange }) {
  return (
    <View style={styles.bar}>
      {options.map((option) => {
        const isActive = option.key === activeKey;
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => onChange(option.key)}
            activeOpacity={0.8}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.ink,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: '#FFFFFF' },
  label: { color: '#9FB0CC', fontSize: 13, fontWeight: '600' },
  labelActive: { color: colors.ink },
});
