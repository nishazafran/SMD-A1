import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card, { SectionTitle } from '../components/Card';
import FilterChips from '../components/FilterChips';
import LabeledInput from '../components/LabeledInput';
import ActionButton from '../components/ActionButton';
import TaskItem from '../components/TaskItem';
import EmptyState from '../components/EmptyState';
import { colors, spacing } from '../theme';
import { sortTasks } from '../utils/calculations';

const FILTERS = [
  { key: 'pending', label: 'To do' },
  { key: 'done', label: 'Finished' },
  { key: 'all', label: 'Everything' },
];

const SORTS = [
  { key: 'priority', label: 'Smart priority' },
  { key: 'due', label: 'Due date' },
];

const EMPTY_FORM = { title: '', courseCode: '', dueDate: '', estimatedHours: '', weight: '' };

export default function PlannerView({ tasks, courses, onAdd, onToggle, onDelete }) {
  const [filter, setFilter] = useState('pending');
  const [sortMode, setSortMode] = useState('priority');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState('');

  // One handler for every field, so no separate setter per input.
  function updateField(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function validate() {
  const found = {};
  const codes = courses.map((c) => c.code);

  if (form.title.trim().length < 4) {
    found.title = 'Give the task a name of at least 4 characters.';
  }

  if (!codes.includes(form.courseCode)) {
    found.courseCode = 'Pick the course this belongs to.';
  }

  const dateValue = form.dueDate.trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    found.dueDate = 'Use the format YYYY-MM-DD, for example 2026-09-25.';
  } else {
    const [year, month, day] = dateValue.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    const isRealDate =
      month >= 1 &&
      month <= 12 &&
      day >= 1 &&
      day <= 31 &&
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;

    if (!isRealDate) {
      found.dueDate = 'That date does not exist on the calendar.';
    }
  }

  const hours = parseFloat(form.estimatedHours);
  if (Number.isNaN(hours) || hours <= 0 || hours > 40) {
    found.estimatedHours = 'Estimate between 0.5 and 40 hours.';
  }

  const weight = form.weight.trim() === '' ? 0 : parseFloat(form.weight);
  if (Number.isNaN(weight) || weight < 0 || weight > 100) {
    found.weight = 'Weight must be 0–100, or leave it blank.';
  }

  return found;
}

  function submit() {
    const found = validate();
    setErrors(found);

    // Object.keys on the error object is the cleanest "is it valid" check.
    if (Object.keys(found).length > 0) {
      setConfirmation('');
      return;
    }

    onAdd({
      title: form.title.trim(),
      courseCode: form.courseCode,
      dueDate: form.dueDate.trim(),
      estimatedHours: parseFloat(form.estimatedHours),
      weight: form.weight.trim() === '' ? 0 : parseFloat(form.weight),
    });

    setForm(EMPTY_FORM);
    setShowForm(false);
    setConfirmation('Task added to your plan.');
  }

  const filtered = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'done') return task.completed;
    return true;
  });

  const visible = sortTasks(filtered, sortMode);
  const pendingHours = tasks
    .filter((t) => !t.completed)
    .reduce((sum, t) => sum + t.estimatedHours, 0);

  return (
    <View>
      <Card>
        <SectionTitle title="This week" hint={`${tasks.filter((t) => !t.completed).length} open`} />
        <Text style={styles.summary}>
          About {pendingHours} hour(s) of work is still queued. Smart priority ranks by how
          close the deadline is, how much the task is worth and how long it takes.
        </Text>
        <View style={styles.actionRow}>
          <ActionButton
            label={showForm ? 'Close form' : 'Add a task'}
            variant={showForm ? 'ghost' : 'solid'}
            onPress={() => {
              setShowForm(!showForm);
              setConfirmation('');
              setErrors({});
            }}
          />
        </View>
        {confirmation !== '' && <Text style={styles.confirm}>{confirmation}</Text>}
      </Card>

      {/* The form is mounted only when needed — plain conditional rendering. */}
      {showForm && (
        <Card>
          <SectionTitle title="New task" />
          <LabeledInput
            label="What has to be done"
            value={form.title}
            onChangeText={(value) => updateField('title', value)}
            placeholder="Finish ER diagram"
            error={errors.title}
          />

          <Text style={styles.fieldLabel}>Course</Text>
          <FilterChips
            options={courses.map((c) => ({ key: c.code, label: c.code }))}
            activeKey={form.courseCode}
            onChange={(code) => updateField('courseCode', code)}
          />
          {errors.courseCode ? <Text style={styles.error}>{errors.courseCode}</Text> : null}

          <LabeledInput
            label="Due date"
            value={form.dueDate}
            onChangeText={(value) => updateField('dueDate', value)}
            placeholder="2026-09-25"
            maxLength={10}
            error={errors.dueDate}
            helper="Format: YYYY-MM-DD"
          />
          <LabeledInput
            label="Estimated hours"
            value={form.estimatedHours}
            onChangeText={(value) => updateField('estimatedHours', value)}
            placeholder="3"
            keyboardType="numeric"
            maxLength={4}
            error={errors.estimatedHours}
          />
          <LabeledInput
            label="Worth (% of course marks)"
            value={form.weight}
            onChangeText={(value) => updateField('weight', value)}
            placeholder="10"
            keyboardType="numeric"
            maxLength={5}
            error={errors.weight}
            helper="Optional — leave blank if it is not graded."
          />

          <ActionButton label="Save task" onPress={submit} />
        </Card>
      )}

      <FilterChips options={FILTERS} activeKey={filter} onChange={setFilter} />
      <FilterChips options={SORTS} activeKey={sortMode} onChange={setSortMode} />

      {visible.length === 0 ? (
        <EmptyState
          title={filter === 'done' ? 'Nothing finished yet' : 'Nothing to do'}
          message={
            filter === 'done'
              ? 'Tick a task off in the To do list and it will show up here.'
              : 'Your list is clear. Add a task to keep the dashboard honest.'
          }
        />
      ) : (
        visible.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { fontSize: 13, color: colors.inkSoft, lineHeight: 19 },
  actionRow: { marginTop: spacing.md },
  confirm: { fontSize: 13, color: colors.safe, fontWeight: '600', marginTop: spacing.sm },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: colors.ink, marginBottom: 6 },
  error: { fontSize: 12, color: colors.danger, marginBottom: spacing.md, marginTop: -4 },
});
