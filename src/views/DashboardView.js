import React from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import Card, { SectionTitle } from '../components/Card';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import { colors, spacing, chartConfig } from '../theme';
import {
  attendancePercent,
  projectedGpa,
  buildAlerts,
  daysUntil,
} from '../utils/calculations';

// Charts sit inside a Card, so subtract the screen padding and the card padding.
const chartWidth = Dimensions.get('window').width - 64;

const SLICE_COLORS = ['#4C3BCF', '#0F766E', '#B45309', '#B42318', '#2563EB'];

export default function DashboardView({ student, courses, tasks, threshold }) {
  const alerts = buildAlerts(courses, tasks, threshold);
  const pending = tasks.filter((t) => !t.completed);

  const gpa = projectedGpa(courses);
  const averageAttendance =
    courses.length === 0
      ? 0
      : courses.reduce((sum, c) => sum + attendancePercent(c), 0) / courses.length;
  const hoursLeft = pending.reduce((sum, t) => sum + t.estimatedHours, 0);
  const atRisk = courses.filter((c) => attendancePercent(c) < threshold).length;

  // ---- chart 1: CGPA trend, with this semester's projection appended -------
  const gpaData = {
    labels: [...student.gpaHistory.map((h) => h.semester), 'Now'],
    datasets: [{ data: [...student.gpaHistory.map((h) => h.gpa), Number(gpa.toFixed(2))] }],
  };

  // ---- chart 2: attendance per course -------------------------------------
  const attendanceData = {
    labels: courses.map((c) => c.code),
    datasets: [{ data: courses.map((c) => Number(attendancePercent(c).toFixed(1))) }],
  };

  // ---- chart 3: where the remaining study hours actually go ---------------
  const hoursByCourse = pending.reduce((totals, task) => {
    totals[task.courseCode] = (totals[task.courseCode] || 0) + task.estimatedHours;
    return totals;
  }, {});

  const pieData = Object.keys(hoursByCourse).map((code, index) => ({
    name: `${code} (h)`,
    population: hoursByCourse[code],
    color: SLICE_COLORS[index % SLICE_COLORS.length],
    legendFontColor: colors.inkSoft,
    legendFontSize: 12,
  }));

  return (
    <View>
      <View style={styles.statRow}>
        <StatCard
          label="Projected GPA"
          value={gpa.toFixed(2)}
          caption="from current marks"
          status={gpa >= 3 ? 'safe' : gpa >= 2.5 ? 'warning' : 'critical'}
        />
        <StatCard
          label="Avg attendance"
          value={`${averageAttendance.toFixed(0)}%`}
          caption={`${atRisk} course(s) below ${threshold}%`}
          status={averageAttendance >= threshold ? 'safe' : 'critical'}
        />
      </View>

      <View style={styles.statRow}>
        <StatCard label="Open tasks" value={pending.length} caption="not finished yet" />
        <StatCard label="Work left" value={`${hoursLeft}h`} caption="estimated" />
      </View>

      <Card>
        <SectionTitle title="Needs your attention" hint={`${alerts.length} item(s)`} />
        {alerts.length === 0 ? (
          <EmptyState
            title="Nothing is slipping"
            message="Attendance is above the threshold and no deadline is inside three days."
          />
        ) : (
          alerts.map((alert) => (
            <View key={alert.id} style={styles.alert}>
              <Badge label={alert.status === 'critical' ? 'Act now' : 'Watch'} status={alert.status} />
              <Text style={styles.alertTitle}>{alert.title}</Text>
              <Text style={styles.alertDetail}>{alert.detail}</Text>
            </View>
          ))
        )}
      </Card>

      <Card>
        <SectionTitle title="GPA trend" hint="last 4 semesters + now" />
        <LineChart
          data={gpaData}
          width={chartWidth}
          height={200}
          chartConfig={chartConfig}
          fromZero={false}
          bezier
          style={styles.chart}
        />
        <Text style={styles.note}>
          The last point is this semester projected from marks already graded, so it moves as
          soon as a result is entered.
        </Text>
      </Card>

      <Card>
        <SectionTitle title="Attendance by course" hint={`threshold ${threshold}%`} />
        <BarChart
          data={attendanceData}
          width={chartWidth}
          height={220}
          yAxisLabel=""
          yAxisSuffix="%"
          fromZero
          showValuesOnTopOfBars
          chartConfig={chartConfig}
          style={styles.chart}
        />
      </Card>

      <Card>
        <SectionTitle title="Where your hours go" hint="pending work only" />
        {pieData.length === 0 ? (
          <EmptyState
            title="No pending work"
            message="Add a task in the Planner to see how your week splits across courses."
          />
        ) : (
          <PieChart
            data={pieData}
            width={chartWidth}
            height={190}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="8"
          />
        )}
      </Card>

      <Card>
        <SectionTitle title="Next deadline" />
        {pending.length === 0 ? (
          <EmptyState title="Clear" message="Nothing is queued up." />
        ) : (
          (() => {
            const next = [...pending].sort(
              (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
            )[0];
            const days = daysUntil(next.dueDate);
            return (
              <View>
                <Text style={styles.nextTitle}>{next.title}</Text>
                <Text style={styles.alertDetail}>
                  {next.courseCode} · {next.dueDate} ·{' '}
                  {days < 0 ? 'overdue' : days === 0 ? 'today' : `${days} day(s) away`}
                </Text>
              </View>
            );
          })()
        )}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  statRow: { flexDirection: 'row', marginBottom: spacing.md },
  alert: { borderTopWidth: 1, borderTopColor: colors.line, paddingVertical: spacing.md },
  alertTitle: { fontSize: 14, fontWeight: '600', color: colors.ink, marginTop: spacing.sm },
  alertDetail: { fontSize: 12, color: colors.inkSoft, marginTop: 2, lineHeight: 17 },
  nextTitle: { fontSize: 15, fontWeight: '700', color: colors.ink },
  chart: { marginLeft: -8, borderRadius: 12 },
  note: { fontSize: 12, color: colors.inkSoft, lineHeight: 17 },
});
