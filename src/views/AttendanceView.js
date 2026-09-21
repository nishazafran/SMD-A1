import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import Card, { SectionTitle } from '../components/Card';
import FilterChips from '../components/FilterChips';
import CourseCard from '../components/CourseCard';
import EmptyState from '../components/EmptyState';
import ActionButton from '../components/ActionButton';
import { colors, spacing, radius } from '../theme';
import { attendancePercent, attendanceStatus } from '../utils/calculations';

const FILTERS = [
  { key: 'all', label: 'All courses' },
  { key: 'risk', label: 'At risk' },
  { key: 'safe', label: 'Comfortable' },
];

export default function AttendanceView({ courses, threshold, onThresholdChange}) {
  // Local state: only this view cares about the search text and the filter.
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const visible = courses
    .filter((course) => {
      const needle = query.trim().toLowerCase();
      if (needle === '') return true;
      return (
        course.code.toLowerCase().includes(needle) ||
        course.title.toLowerCase().includes(needle) ||
        course.instructor.toLowerCase().includes(needle)
      );
    })
    .filter((course) => {
      if (filter === 'risk') return attendancePercent(course) < threshold + 5;
      if (filter === 'safe') return attendanceStatus(course, threshold) === 'safe';
      return true;
    })
    // Worst attendance first: the thing you need to act on is on top.
    .sort((a, b) => attendancePercent(a) - attendancePercent(b));

  return (
    <View>
      <Card>
        <SectionTitle title="Attendance rule" hint="university minimum" />
        <Text style={styles.thresholdValue}>{threshold}%</Text>
        <Text style={styles.help}>
          Every warning, colour and bunk budget in the app is recalculated from this one number.
        </Text>
        <View style={styles.thresholdRow}>
          <View style={styles.thresholdBtn}>
            <ActionButton
              label="− 5%"
              variant="ghost"
              disabled={threshold <= 50}
              onPress={() => onThresholdChange(threshold - 5)}
            />
          </View>
          <View style={styles.thresholdBtn}>
            <ActionButton
              label="+ 5%"
              variant="ghost"
              disabled={threshold >= 95}
              onPress={() => onThresholdChange(threshold + 5)}
            />
          </View>
        </View>
      </Card>

      <TextInput
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        placeholder="Search by course, code or teacher"
        placeholderTextColor="#9AA5B8"
      />

      <FilterChips options={FILTERS} activeKey={filter} onChange={setFilter} />

      {/* Two different empty states: nothing matched a search vs. no courses at all. */}
      {visible.length === 0 ? (
        <EmptyState
          title={query ? 'No match' : 'No courses yet'}
          message={
            query
              ? `Nothing matches "${query.trim()}". Clear the search or pick another filter.`
              : 'Add a course to your semester to start tracking attendance.'
          }
        />
      ) : (
        visible.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            threshold={threshold}
          />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  thresholdValue: { fontSize: 30, fontWeight: '700', color: colors.ink },
  help: { fontSize: 12, color: colors.inkSoft, marginTop: 4, lineHeight: 17 },
  thresholdRow: { flexDirection: 'row', marginTop: spacing.md },
  thresholdBtn: { flex: 1, marginRight: spacing.sm },
  search: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.ink,
    marginBottom: spacing.md,
  },
});
