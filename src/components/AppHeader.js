import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';

// Presentational component: it owns no state, it only renders the props
// it is given. Reused on every view.
export default function AppHeader({ student, riskCount }) {
  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <View style={styles.wrap}>
      <View style={styles.avatar}>
        <Text style={styles.initials}>{initials}</Text>
      </View>

      <View style={styles.text}>
        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.meta}>
          {student.regNo} · Semester {student.semester}
        </Text>
      </View>

      {/* Conditional rendering: the pill only exists when something needs attention. */}
      {riskCount > 0 && (
        <View style={styles.pill}>
          <Text style={styles.pillText}>{riskCount}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.ink,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  text: { flex: 1, marginLeft: spacing.md },
  name: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  meta: { color: '#9FB0CC', fontSize: 12, marginTop: 2 },
  pill: {
    minWidth: 26,
    height: 26,
    borderRadius: 13,
    paddingHorizontal: 8,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
