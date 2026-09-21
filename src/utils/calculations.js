// calculations.js — pure JavaScript. No React in this file.
// Every number the UI shows is derived here, which keeps the components
// simple and makes the logic easy to test and to explain.

/* ---------------------------------- attendance --------------------------- */

export function attendancePercent(course) {
  const { held, attended } = course.attendance;
  if (held === 0) return 0; // guard against divide-by-zero (empty state)
  return (attended / held) * 100;
}

// How many of the remaining lectures can still be missed while finishing
// the semester on or above the threshold.
// (attended + remaining - skipped) / (held + remaining) >= threshold
export function skippableClasses(course, threshold) {
  const { held, attended, plannedRemaining } = course.attendance;
  const total = held + plannedRemaining;
  const allowance = attended + plannedRemaining - (threshold / 100) * total;
  return Math.max(0, Math.floor(allowance));
}

// If already below the threshold: how many lectures in a row must be
// attended to climb back to it.  (attended + x) / (held + x) >= t
export function classesToRecover(course, threshold) {
  const t = threshold / 100;
  const { held, attended } = course.attendance;
  if (held === 0 || attended / held >= t) return 0;
  return Math.ceil((t * held - attended) / (1 - t));
}

export function attendanceStatus(course, threshold) {
  const percent = attendancePercent(course);
  if (percent >= threshold + 5) return 'safe';
  if (percent >= threshold) return 'warning';
  return 'critical';
}

/* ------------------------------------ marks ------------------------------ */

// Weighted marks banked so far, out of 100 for the whole course.
export function weightedScore(course) {
  return course.assessments.reduce(
    (sum, a) => (a.obtained === null ? sum : sum + (a.obtained / a.total) * a.weight),
    0
  );
}

export function completedWeight(course) {
  return course.assessments
    .filter((a) => a.obtained !== null)
    .reduce((sum, a) => sum + a.weight, 0);
}

export function remainingWeight(course) {
  return 100 - completedWeight(course);
}

// Percentage across only the graded assessments — the "how am I doing" number.
export function currentPercentage(course) {
  const done = completedWeight(course);
  return done === 0 ? 0 : (weightedScore(course) / done) * 100;
}

// Average percentage needed across everything not yet graded to hit a target.
// Returns null when nothing is left to be graded.
export function requiredInRemaining(course, target) {
  const left = remainingWeight(course);
  if (left <= 0) return null;
  return ((target - weightedScore(course)) / left) * 100;
}

export function letterGrade(percent) {
  if (percent >= 85) return 'A';
  if (percent >= 80) return 'A-';
  if (percent >= 75) return 'B+';
  if (percent >= 70) return 'B';
  if (percent >= 65) return 'B-';
  if (percent >= 60) return 'C+';
  if (percent >= 50) return 'C';
  return 'F';
}

export function gradePoints(percent) {
  if (percent >= 85) return 4.0;
  if (percent >= 80) return 3.7;
  if (percent >= 75) return 3.3;
  if (percent >= 70) return 3.0;
  if (percent >= 65) return 2.7;
  if (percent >= 60) return 2.3;
  if (percent >= 50) return 2.0;
  return 0;
}

// Credit-hour weighted GPA projection from current standing in every course.
export function projectedGpa(courses) {
  const credits = courses.reduce((sum, c) => sum + c.creditHours, 0);
  if (credits === 0) return 0;
  const points = courses.reduce(
    (sum, c) => sum + gradePoints(currentPercentage(c)) * c.creditHours,
    0
  );
  return points / credits;
}

/* ------------------------------------ tasks ------------------------------ */

export function daysUntil(dateString) {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const due = new Date(dateString);
  return Math.round((due - startOfToday) / 86400000);
}

// Deadline pressure + how much the task is worth + how long it takes.
export function priorityScore(task) {
  const days = daysUntil(task.dueDate);
  const urgency = days <= 0 ? 100 : Math.max(0, 100 - days * 10);
  return Math.round(urgency + task.weight * 2 + task.estimatedHours * 3);
}

export function priorityLabel(score) {
  if (score >= 90) return 'High';
  if (score >= 55) return 'Medium';
  return 'Low';
}

export function priorityStatus(score) {
  if (score >= 90) return 'critical';
  if (score >= 55) return 'warning';
  return 'safe';
}

// Returns a NEW sorted array so the caller's state is never mutated.
export function sortTasks(list, mode) {
  const copy = [...list];
  if (mode === 'due') {
    return copy.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }
  return copy.sort((a, b) => priorityScore(b) - priorityScore(a));
}

/* ----------------------------------- alerts ------------------------------ */

// Builds the dashboard warning list purely from the current data,
// so alerts appear and disappear on their own as values change.
export function buildAlerts(courses, tasks, threshold) {
  const alerts = [];

  courses.forEach((course) => {
    const status = attendanceStatus(course, threshold);
    if (status === 'critical') {
      const need = classesToRecover(course, threshold);
      alerts.push({
        id: `att-${course.id}`,
        status: 'critical',
        title: `${course.code} attendance is ${attendancePercent(course).toFixed(0)}%`,
        detail:
          need > 0
            ? `Attend the next ${need} lecture${need === 1 ? '' : 's'} to get back to ${threshold}%.`
            : 'Below the threshold.',
      });
    } else if (status === 'warning') {
      alerts.push({
        id: `att-${course.id}`,
        status: 'warning',
        title: `${course.code} is close to the limit`,
        detail: `${skippableClasses(course, threshold)} lecture(s) of slack left this semester.`,
      });
    }
  });

  tasks
    .filter((t) => !t.completed && daysUntil(t.dueDate) <= 3)
    .forEach((t) => {
      const days = daysUntil(t.dueDate);
      alerts.push({
        id: `task-${t.id}`,
        status: days < 0 ? 'critical' : 'warning',
        title: t.title,
        detail:
          days < 0
            ? `Overdue by ${Math.abs(days)} day(s) — ${t.courseCode}.`
            : days === 0
            ? `Due today — ${t.courseCode}.`
            : `Due in ${days} day(s) — ${t.courseCode}.`,
      });
    });

  return alerts;
}
