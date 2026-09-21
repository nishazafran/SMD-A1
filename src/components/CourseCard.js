import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import Badge from './Badge';
import ProgressBar from './ProgressBar';
import ActionButton from './ActionButton';
import {
  attendancePercent,
  attendanceStatus,
  skippableClasses,
  classesToRecover,
} from '../utils/calculations';
import { colors, spacing } from '../theme';

export default function CourseCard({ course, threshold }) {
  const [simulation, setSimulation] = useState(null);

  const percent = attendancePercent(course);
  const status = attendanceStatus(course, threshold);
  const { held, attended, plannedRemaining } = course.attendance;

  let advice;

  if (status === 'critical') {
    const need = classesToRecover(course, threshold);
    advice = `Attend the next ${need} lecture${need === 1 ? '' : 's'} without a break to reach ${threshold}%.`;
  } else {
    const spare = skippableClasses(course, threshold);
    advice =
      spare === 0
        ? `No slack left — every one of the ${plannedRemaining} remaining lectures counts.`
        : `You can still miss ${spare} of the ${plannedRemaining} remaining lecture${
            plannedRemaining === 1 ? '' : 's'
          }.`;
  }

  const simulatedAttended = simulation === 'attend' ? attended + 1 : attended;
  const simulatedHeld = simulation ? held + 1 : held;
  const simulatedPercent = simulation
    ? (simulatedAttended / simulatedHeld) * 100
    : null;

  return (
    <Card>
      <View style={styles.head}>
        <View style={styles.headText}>
          <Text style={styles.code}>{course.code}</Text>
          <Text style={styles.title}>{course.title}</Text>
        </View>
        <Badge
          label={`${percent.toFixed(0)}%`}
          status={status === 'critical' ? 'critical' : status}
        />
      </View>

      <ProgressBar value={percent} threshold={threshold} status={status} />

      <Text style={styles.counts}>
        {attended} of {held} attended · {plannedRemaining} left this semester
      </Text>

      <Text style={[styles.advice, status === 'critical' && { color: colors.danger }]}>
        {advice}
      </Text>

      <Text style={styles.simulatorTitle}>Attendance simulator</Text>
      <Text style={styles.simulatorHelp}>
        This does not change your official attendance. It only shows what your attendance could
        look like after the next class.
      </Text>

      <View style={styles.actions}>
        <View style={styles.action}>
          <ActionButton
            label="Attend next class"
            onPress={() => setSimulation('attend')}
          />
        </View>

        <View style={styles.action}>
          <ActionButton
            label="Miss next class"
            variant="ghost"
            onPress={() => setSimulation('miss')}
          />
        </View>
      </View>

      {simulation && (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>
            If you {simulation === 'attend' ? 'attend' : 'miss'} the next class:
          </Text>
          <Text style={styles.resultValue}>
            {simulatedAttended} of {simulatedHeld} attended · {simulatedPercent.toFixed(1)}%
          </Text>
          <Text style={styles.resultNote}>
            Current official attendance remains {attended} of {held}.
          </Text>
        </View>
      )}

      {simulation && (
        <ActionButton
          label="Clear simulation"
          variant="ghost"
          onPress={() => setSimulation(null)}
        />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md },
  headText: { flex: 1, paddingRight: spacing.sm },
  code: { fontSize: 13, fontWeight: '700', color: colors.accent },
  title: { fontSize: 15, fontWeight: '600', color: colors.ink, marginTop: 2 },
  counts: { fontSize: 12, color: colors.inkSoft, marginTop: spacing.sm },
  advice: { fontSize: 13, color: colors.ink, marginTop: spacing.xs, lineHeight: 18 },
  simulatorTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.md,
  },
  simulatorHelp: {
    fontSize: 12,
    color: colors.inkSoft,
    marginTop: spacing.xs,
    lineHeight: 17,
  },
  actions: { flexDirection: 'row', marginTop: spacing.md },
  action: { flex: 1, marginRight: spacing.sm },
  result: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.background,
    borderRadius: 8,
  },
  resultTitle: { fontSize: 12, color: colors.inkSoft },
  resultValue: { fontSize: 18, fontWeight: '700', color: colors.ink, marginTop: 4 },
  resultNote: { fontSize: 11, color: colors.inkSoft, marginTop: 4 },
});
