import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Platform, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import AppHeader from './src/components/AppHeader';
import ViewSwitcher from './src/components/ViewSwitcher';
import DashboardView from './src/views/DashboardView';
import AttendanceView from './src/views/AttendanceView';
import GradesView from './src/views/GradesView';
import PlannerView from './src/views/PlannerView';

import { student, courses as seedCourses, tasks as seedTasks } from './src/data/appData';
import { attendancePercent } from './src/utils/calculations';
import { colors, spacing } from './src/theme';

const VIEWS = [
  { key: 'dashboard', label: 'Overview' },
  { key: 'attendance', label: 'Attendance' },
  { key: 'grades', label: 'Grades' },
  { key: 'planner', label: 'Planner' },
];

export default function App() {
  // Which screen is on show. No navigation library — just a string in state.
  const [activeView, setActiveView] = useState('dashboard');

  // Shared application state lives here, at the closest common parent of
  // every view that needs it. Children receive values as props and report
  // changes back through callbacks.
  const [courses, setCourses] = useState(seedCourses);
  const [tasks, setTasks] = useState(seedTasks);
  const [threshold, setThreshold] = useState(80);

  function addTask(task) {
    setTasks((previous) => [
      ...previous,
      { ...task, id: `t${Date.now()}`, completed: false },
    ]);
  }

  function toggleTask(taskId) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(taskId) {
    setTasks((previous) => previous.filter((task) => task.id !== taskId));
  }

  const riskCount = courses.filter((c) => attendancePercent(c) < threshold).length;

  function renderActiveView() {
    if (activeView === 'attendance') {
      return (
        <AttendanceView
          courses={courses}
          threshold={threshold}
          onThresholdChange={setThreshold}
        />
      );
    }
    if (activeView === 'grades') {
      return <GradesView courses={courses} />;
    }
    if (activeView === 'planner') {
      return (
        <PlannerView
          tasks={tasks}
          courses={courses}
          onAdd={addTask}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      );
    }
    return (
      <DashboardView
        student={student}
        courses={courses}
        tasks={tasks}
        threshold={threshold}
      />
    );
  }

  return (
  <SafeAreaProvider>
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.ink} />
      <View style={styles.top}>
        <AppHeader student={student} riskCount={riskCount} />
        <ViewSwitcher options={VIEWS} activeKey={activeView} onChange={setActiveView} />
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {renderActiveView()}
      </ScrollView>
        </SafeAreaView>
  </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.ink,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  top: { backgroundColor: colors.ink },
  body: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: spacing.lg, paddingBottom: 48 },
});
