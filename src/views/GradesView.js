import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card, { SectionTitle } from '../components/Card';
import FilterChips from '../components/FilterChips';
import Badge from '../components/Badge';
import ProgressBar from '../components/ProgressBar';
import LabeledInput from '../components/LabeledInput';
import ActionButton from '../components/ActionButton';
import EmptyState from '../components/EmptyState';
import { colors, spacing } from '../theme';
import {
  weightedScore,
  completedWeight,
  remainingWeight,
  currentPercentage,
  requiredInRemaining,
  letterGrade,
} from '../utils/calculations';

export default function GradesView({ courses }) {
  const [selectedId, setSelectedId] = useState(courses[0] ? courses[0].id : null);
  const [targetInput, setTargetInput] = useState('80');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  if (courses.length === 0) {
    return (
      <EmptyState
        title="No courses"
        message="Marks appear here once a course is registered."
      />
    );
  }

  const course = courses.find((c) => c.id === selectedId) || courses[0];
  const banked = weightedScore(course);
  const graded = completedWeight(course);
  const left = remainingWeight(course);
  const current = currentPercentage(course);

  // Form validation. Each rule gives a specific message instead of a generic
  // "invalid input", and the result is cleared so stale numbers can't linger.
  function calculate() {
    const raw = targetInput.trim();

    if (raw === '') {
      setError('Enter the total percentage you are aiming for.');
      setResult(null);
      return;
    }
    if (!/^\d+(\.\d+)?$/.test(raw)) {
      setError('Use digits only, for example 80 or 82.5.');
      setResult(null);
      return;
    }

    const target = parseFloat(raw);
    if (target < 1 || target > 100) {
      setError('The target has to be between 1 and 100.');
      setResult(null);
      return;
    }

    setError('');
    setResult({ target, needed: requiredInRemaining(course, target) });
  }

  // Turn the raw number into a verdict the student can act on.
  function verdict(needed) {
    if (needed === null) return { status: 'safe', text: 'Everything is graded — this is your final standing.' };
    if (needed <= 0) return { status: 'safe', text: 'Already secured. Even a zero in what is left keeps this target.' };
    if (needed > 100) return { status: 'critical', text: 'Not reachable any more, even with full marks in everything left.' };
    if (needed > 85) return { status: 'warning', text: 'Reachable, but it leaves almost no room for a bad paper.' };
    return { status: 'safe', text: 'Comfortably reachable with steady work.' };
  }

  return (
    <View>
      <FilterChips
        options={courses.map((c) => ({ key: c.id, label: c.code }))}
        activeKey={course.id}
        onChange={(id) => {
          setSelectedId(id);
          setResult(null); // a result from another course would be misleading
          setError('');
        }}
      />

      <Card>
        <SectionTitle title={course.title} hint={`${course.creditHours} credit hours`} />
        <Text style={styles.teacher}>{course.instructor}</Text>

        <View style={styles.headline}>
          <Text style={styles.big}>{current.toFixed(1)}%</Text>
          <Badge
            label={`Grade ${letterGrade(current)}`}
            status={current >= 75 ? 'safe' : current >= 60 ? 'warning' : 'critical'}
          />
        </View>
        <ProgressBar
          value={current}
          status={current >= 75 ? 'safe' : current >= 60 ? 'warning' : 'critical'}
        />
        <Text style={styles.note}>
          {banked.toFixed(1)} marks banked out of the {graded}% graded so far. {left}% of the
          course is still open.
        </Text>
      </Card>

      <Card>
        <SectionTitle title="Breakdown" hint="weight of each item" />
        {course.assessments.map((item) => {
          const isGraded = item.obtained !== null;
          const percent = isGraded ? (item.obtained / item.total) * 100 : 0;
          return (
            <View key={item.id} style={styles.row}>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowMeta}>
                  {isGraded
                    ? `${item.obtained}/${item.total} · ${percent.toFixed(0)}%`
                    : 'Not graded yet'}
                </Text>
              </View>
              <Badge
                label={`${item.weight}%`}
                status={!isGraded ? 'warning' : percent >= 70 ? 'safe' : 'critical'}
              />
            </View>
          );
        })}
      </Card>

      <Card>
        <SectionTitle title="What do I need?" hint="target calculator" />
        <LabeledInput
          label="Target total percentage"
          value={targetInput}
          onChangeText={setTargetInput}
          placeholder="80"
          keyboardType="numeric"
          maxLength={5}
          error={error}
          helper="Between 1 and 100."
        />
        <ActionButton label="Calculate" onPress={calculate} />

        {/* Conditional rendering: the answer block only exists after a valid run. */}
        {result && (
          <View style={styles.result}>
            {left <= 0 ? (
              <Text style={styles.resultText}>Nothing left to be graded in this course.</Text>
            ) : (
              <>
                <Text style={styles.resultBig}>
                  {Math.max(0, Math.min(100, result.needed)).toFixed(1)}%
                </Text>
                <Text style={styles.resultText}>
                  average needed across the remaining {left}% ({
                    course.assessments
                      .filter((a) => a.obtained === null)
                      .map((a) => a.title)
                      .join(', ') || 'remaining work'
                  }) to finish on {result.target}%.
                </Text>
                <View style={styles.verdict}>
                  <Badge
                    label={verdict(result.needed).status === 'safe' ? 'Doable' : verdict(result.needed).status === 'warning' ? 'Tight' : 'Out of reach'}
                    status={verdict(result.needed).status}
                  />
                  <Text style={styles.resultText}>{verdict(result.needed).text}</Text>
                </View>
              </>
            )}
          </View>
        )}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  teacher: { fontSize: 13, color: colors.inkSoft, marginBottom: spacing.md },
  headline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  big: { fontSize: 32, fontWeight: '700', color: colors.ink },
  note: { fontSize: 12, color: colors.inkSoft, marginTop: spacing.sm, lineHeight: 17 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  rowText: { flex: 1, paddingRight: spacing.sm },
  rowTitle: { fontSize: 14, fontWeight: '600', color: colors.ink },
  rowMeta: { fontSize: 12, color: colors.inkSoft, marginTop: 2 },
  result: { marginTop: spacing.lg, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: spacing.md },
  resultBig: { fontSize: 30, fontWeight: '700', color: colors.accent },
  resultText: { fontSize: 13, color: colors.ink, lineHeight: 19, marginTop: 4 },
  verdict: { marginTop: spacing.md },
});
