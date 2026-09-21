import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Card from './Card';
import Badge from './Badge';
import { colors, spacing } from '../theme';
import { daysUntil, priorityScore, priorityLabel, priorityStatus } from '../utils/calculations';

export default function TaskItem({ task, onToggle, onDelete }) {
  const score = priorityScore(task);
  const days = daysUntil(task.dueDate);

  const dueText = task.completed
    ? 'Done'
    : days < 0
    ? `Overdue by ${Math.abs(days)} day(s)`
    : days === 0
    ? 'Due today'
    : `Due in ${days} day(s)`;

  return (
    <Card style={task.completed && styles.done}>
      <View style={styles.row}>
        {/* A checkbox built from a plain TouchableOpacity — its look is
            driven by task.completed. */}
        <TouchableOpacity
          onPress={() => onToggle(task.id)}
          style={[styles.box, task.completed && styles.boxChecked]}
          activeOpacity={0.7}
        >
          {task.completed && <Text style={styles.tick}>✓</Text>}
        </TouchableOpacity>

        <View style={styles.body}>
          <Text style={[styles.title, task.completed && styles.strike]}>{task.title}</Text>
          <Text style={styles.meta}>
            {task.courseCode} · {dueText} · {task.estimatedHours}h · worth {task.weight}%
          </Text>

          {!task.completed && (
            <View style={styles.badgeRow}>
              <Badge
                label={`${priorityLabel(score)} priority`}
                status={priorityStatus(score)}
              />
            </View>
          )}
        </View>

        <TouchableOpacity onPress={() => onDelete(task.id)} hitSlop={styles.hit}>
          <Text style={styles.remove}>Remove</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  done: { backgroundColor: '#F7F9FC' },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  boxChecked: { backgroundColor: colors.safe, borderColor: colors.safe },
  tick: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  body: { flex: 1, marginHorizontal: spacing.md },
  title: { fontSize: 15, fontWeight: '600', color: colors.ink },
  strike: { textDecorationLine: 'line-through', color: colors.inkSoft },
  meta: { fontSize: 12, color: colors.inkSoft, marginTop: 3 },
  badgeRow: { marginTop: spacing.sm },
  remove: { fontSize: 12, color: colors.danger, fontWeight: '600' },
  hit: { top: 10, bottom: 10, left: 10, right: 10 },
});
