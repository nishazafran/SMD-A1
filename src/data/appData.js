// appData.js — all seed data as plain JavaScript objects and arrays.

export const student = {
  name: 'Nisha Zafran',
  regNo: '23i3023',
  program: 'BS Software Engineering',
  semester: 7,
  gpaHistory: [
    { semester: 'S1', gpa: 3.12 },
    { semester: 'S2', gpa: 3.28 },
    { semester: 'S3', gpa: 3.33 },
    { semester: 'S4', gpa: 3.44 },
    { semester: 'S5', gpa: 3.55 },
    { semester: 'S6', gpa: 3.66 },
  ],
};

export const courses = [
  {
    id: 'c1',
    code: 'CSC291',
    title: 'Software for Mobile Devices',
    creditHours: 3,
    instructor: 'Mr. Junaid',
    attendance: { held: 24, attended: 19, plannedRemaining: 8 },
    assessments: [
      { id: 'a1', title: 'Quiz 1', obtained: 8, total: 10, weight: 5 },
      { id: 'a2', title: 'Assignment 1', obtained: 17, total: 20, weight: 10 },
      { id: 'a3', title: 'Midterm', obtained: 21, total: 35, weight: 25 },
      { id: 'a4', title: 'Final Exam', obtained: null, total: 50, weight: 45 },
      { id: 'a5', title: 'Project', obtained: null, total: 30, weight: 15 },
    ],
  },
  {
    id: 'c2',
    code: 'CSC301',
    title: 'Information Security',
    creditHours: 3,
    instructor: 'Zaheer ul Sani',
    attendance: { held: 22, attended: 18, plannedRemaining: 8 },
    assessments: [
      { id: 'b1', title: 'Quiz 1', obtained: 8, total: 10, weight: 5 },
      { id: 'b2', title: 'Quiz 2', obtained: 9, total: 10, weight: 5 },
      { id: 'b3', title: 'Midterm', obtained: 25, total: 35, weight: 25 },
      { id: 'b4', title: 'Assignment', obtained: 17, total: 20, weight: 20 },
      { id: 'b5', title: 'Final Exam', obtained: null, total: 50, weight: 45 },
    ],
  },
  {
    id: 'c3',
    code: 'GEN301',
    title: 'Generative AI',
    creditHours: 3,
    instructor: 'Shahela Saif',
    attendance: { held: 20, attended: 17, plannedRemaining: 10 },
    assessments: [
      { id: 'd1', title: 'Quiz 1', obtained: 9, total: 10, weight: 10 },
      { id: 'd2', title: 'Midterm', obtained: 28, total: 35, weight: 30 },
      { id: 'd3', title: 'Final Exam', obtained: null, total: 50, weight: 60 },
    ],
  },
  {
    id: 'c4',
    code: 'CSC401',
    title: 'Parallel Distributed Computing',
    creditHours: 3,
    instructor: 'Uzma Mahar',
    attendance: { held: 18, attended: 16, plannedRemaining: 10 },
    assessments: [
      { id: 'e1', title: 'Quiz 1', obtained: 8, total: 10, weight: 10 },
      { id: 'e2', title: 'Midterm', obtained: 27, total: 35, weight: 30 },
      { id: 'e3', title: 'Final Exam', obtained: null, total: 50, weight: 60 },
    ],
  },
];

export const tasks = [
  {
    id: 't1',
    courseCode: 'CSC291',
    title: 'Build the React Native prototype',
    dueDate: '2026-09-20',
    estimatedHours: 6,
    weight: 10,
    completed: false,
  },
  {
    id: 't2',
    courseCode: 'CSC301',
    title: 'Review Information Security concepts',
    dueDate: '2026-09-18',
    estimatedHours: 3,
    weight: 5,
    completed: false,
  },
  {
    id: 't3',
    courseCode: 'GEN301',
    title: 'Revise Generative AI concepts',
    dueDate: '2026-09-26',
    estimatedHours: 4,
    weight: 10,
    completed: false,
  },
  {
    id: 't4',
    courseCode: 'CSC401',
    title: 'Prepare Parallel Distributed Computing notes',
    dueDate: '2026-09-22',
    estimatedHours: 3,
    weight: 5,
    completed: false,
  },
];
