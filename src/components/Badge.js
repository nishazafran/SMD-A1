import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { radius, statusColors } from '../theme';

// One badge, three meanings. The status prop ('safe' | 'warning' | 'critical')
// decides the colours, so callers never pass raw hex values around.
export default function Badge({ label, status = 'safe' }) {
  const { fg, bg } = statusColors(status);
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  text: { fontSize: 12, fontWeight: '700' },
});
