#Mobile Application Development — Open-Ended AI-Assisted Assignment
# CampusPulse — an early-warning portal for students

A React Native (Expo) app that reimagines the "read-only numbers" experience of a university student portal with one that tells students what the numbers mean and what to do next.

---

## 1. The Problem

FLEX and similar university portals provide important academic information, but students often have to interpret the numbers themselves. For example, a portal may show an attendance percentage without explaining how many more classes a student can miss, or show assessment marks without helping the student understand what score is needed in the final exam.

**CampusPulse does the arithmetic.** It turns academic data into simple, actionable information that answers questions students commonly ask:

| Student's question                              | Where it is answered                           |
| ----------------------------------------------- | ---------------------------------------------- |
| Am I at risk because of my attendance?          | Attendance — risk status and attendance advice |
| How many lectures can I still miss?             | Attendance — bunk budget calculation           |
| What happens if I attend or miss my next class? | Attendance — attendance simulator              |
| Can I still achieve my target grade?            | Grades — target grade calculator               |
| What should I work on first?                    | Planner — smart priority ranking               |
| Is anything needing my attention?               | Overview — data-driven alerts and summaries    |

---

## 2. Proposed Solution

CampusPulse is a mobile-first academic decision-support prototype. Instead of only displaying academic values, it processes the available data and provides useful calculations, warnings, and planning information.

The application has four main views:

1. **Overview** — summarizes the student's academic situation.
2. **Attendance** — helps students understand attendance risk and remaining flexibility.
3. **Grades** — explains current assessment performance and target-grade requirements.
4. **Planner** — helps organize academic tasks according to due dates and priority.

The views are switched using React state and a custom `ViewSwitcher`. No side navigation, bottom navigation bar, or navigation library is used.

The application uses local data for the prototype, so no university backend or external service is required to run it.

---

## 3. Features

* **Overview dashboard** — projected GPA, attendance summary, workload information, automatically generated alerts, and three charts using `react-native-chart-kit`.
* **Attendance** — search by course, code, or instructor; filter courses by attendance risk; adjust the student's attendance planning threshold; view attendance advice and calculate how many remaining lectures can be missed.
* **Attendance simulator** — students can simulate attending or missing the next class without changing the official attendance data.
* **Grades** — weighted breakdown of assessments, current standing and letter grade, plus a target-grade calculator that determines the required final exam score.
* **Planner** — add tasks through a validated form, filter by status, sort by due date or computed priority, mark tasks as completed, and delete tasks.
* **Dynamic feedback** — warnings, recommendations, progress values, and summaries update automatically when application state or user inputs change.
* **Empty and invalid states** — the application provides feedback for empty lists, unsuccessful searches, invalid form inputs, and different academic conditions.

---

## 4. How the Requirements Are Met

| Requirement                       | Where / How                                                                                                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Meaningful student problem        | CampusPulse helps students interpret academic information instead of only displaying raw numbers.                                                                   |
| React Native mobile app           | Expo project using `App.js` and the `src/` directory.                                                                                                               |
| No side or bottom navigation bars | Views are switched using React state and a custom `ViewSwitcher`; no navigation library is used.                                                                    |
| Components                        | Reusable components are located in `src/components`.                                                                                                                |
| Props                             | Data and callback functions are passed from `App.js` to views and reusable components.                                                                              |
| State                             | `useState` manages the active view, courses, tasks, attendance threshold, filters, form data, simulations, and other UI states.                                     |
| Events                            | Buttons, text inputs, filters, task actions, and simulator controls use event handlers.                                                                             |
| Conditional rendering             | Alerts, empty states, form visibility, validation messages, attendance simulation results, and different academic statuses are conditionally rendered.              |
| JavaScript concepts               | Uses arrays, objects, functions, `map`, `filter`, `reduce`, `sort`, spread syntax, template literals, regular expressions, conditions, and data manipulation.       |
| Data-driven UI                    | Courses, assessments, GPA history, and planner tasks are stored as objects and arrays in `src/data/appData.js`.                                                     |
| Meaningful form and validation    | The Planner contains a validated task form, including task name, course, date, estimated hours, and optional weight.                                                |
| Application states                | Includes empty lists, no-search-match, invalid input, completed/pending tasks, and safe/warning/critical attendance states.                                         |
| Reusable components               | `Card`, `Badge`, `ProgressBar`, `FilterChips`, `LabeledInput`, `ActionButton`, `EmptyState`, `StatCard`, `TaskItem`, `CourseCard`, `AppHeader`, and `ViewSwitcher`. |
| Dashboard chart requirement       | The Overview dashboard contains a line chart for GPA history, a bar chart for attendance, and a pie chart for workload distribution using `react-native-chart-kit`. |
| Dynamic behavior                  | Attendance calculations, alerts, filters, planner lists, grade calculations, and simulator results respond to changing state and user input.                        |
| Student-oriented interaction      | Official academic attendance remains read-only while the attendance simulator allows students to explore possible future outcomes.                                  |

---

## 5. Project Structure

```text
CampusPulse/
├── App.js                      # Root component, shared state and view switching
├── src/
│   ├── theme.js                # Colors, spacing and shared styling
│   ├── data/
│   │   └── appData.js          # Student, course and task data
│   ├── utils/
│   │   └── calculations.js     # Attendance, grades, priority and alert calculations
│   ├── components/             # Reusable UI components
│   └── views/
│       ├── DashboardView.js
│       ├── AttendanceView.js
│       ├── GradesView.js
│       └── PlannerView.js
├── assets/
├── package.json
├── app.json
├── index.js
├── README.md
└── AI_USAGE_REPORT.md
```

### State and Data Flow

Shared application state is maintained in `App.js` because multiple views need access to the same information.

For example:

* Course and attendance data are passed to the Attendance and Grades views.
* Planner tasks are passed to the Dashboard and Planner views.
* The attendance threshold is used by the dashboard and Attendance view.
* Planner actions use callbacks such as `onAdd`, `onToggle`, and `onDelete`.
* Attendance data is treated as official/read-only data in the student interface.
* Attendance simulation is handled locally by the course card and does not modify the official attendance record.

This allows the application to demonstrate React state, props, events, conditional rendering, and data-driven UI without requiring a backend.

---

## 6. Attendance Design

CampusPulse does not allow students to directly modify their official attendance.

Instead, the Attendance section provides:

* Current attendance percentage
* Attendance threshold used for personal planning
* At-risk and comfortable course filters
* Course search
* Number of remaining lectures
* Number of lectures that can still be missed
* Number of lectures required to recover attendance
* Attendance simulator

The simulator answers questions such as:

> What happens if I attend the next class?

or

> What happens if I miss the next class?

The simulation changes only the displayed calculation. The original attendance data remains unchanged.

---

## 7. Setup and Run

### Requirements

* Node.js 18 or newer
* npm
* Expo Go on an Android/iOS device, or an Android emulator

### Install Dependencies

From the project directory:

```bash
cd CampusPulse
npm install
npx expo install react-native-chart-kit react-native-svg react-native-safe-area-context
```

If the dependencies are already installed, running the installation command again is not required.

### Start the Application

```bash
npx expo start
```

Scan the QR code using **Expo Go** on a phone connected to the same network.

For Android emulator:

```bash
npx expo start --android
```

For web:

```bash
npx expo start --web
```

If Metro's cache needs to be cleared during development:

```bash
npx expo start -c
```

---

## 8. Things to Try

### Overview

* Switch between Overview, Attendance, Grades, and Planner.
* View the GPA trend, attendance chart, and workload chart.
* Check the automatically generated academic alerts.

### Attendance

* Search for a course by course code, course name, or instructor.
* Select **At risk** or **Comfortable** to filter courses.
* Change the attendance planning threshold using `− 5%` and `+ 5%`.
* Check the number of lectures that can still be missed.
* Use **Attend next class** and **Miss next class** in the Attendance Simulator.
* Verify that the simulation changes the displayed result but does not change the official attendance.

### Grades

* Select a course and review its assessment breakdown.
* Change the target grade in the calculator.
* Observe how the required final exam score changes based on the target.

### Planner

* Add a new task.
* Try submitting the form with missing or invalid information to see validation feedback.
* Enter an invalid date such as `2026-20-20` or `2026-02-31` and verify that it is rejected.
* Add a valid task and verify that it immediately appears in the planner.
* Mark a task as completed.
* Switch between **To do**, **Finished**, and **Everything**.
* Sort tasks by **Smart priority** or **Due date**.
* Delete tasks and remove all tasks to observe the empty state.

---

## 9. Technology

* React Native
* Expo
* JavaScript
* React Hooks (`useState`)
* `react-native-chart-kit`
* `react-native-svg`
* `react-native-safe-area-context`

The application is designed as a frontend prototype using local data. No external AI service or backend is required to run the application.

---

## 10. AI-Assisted Development

AI tools were used during development for ideation, code generation, debugging, refactoring, learning, and documentation.

The generated code was reviewed, tested, modified, and adapted to the requirements of the assignment. Final implementation decisions were made based on the application's student-oriented purpose and the assignment requirements.

During development, testing also led to changes such as replacing direct attendance modification with an attendance simulator, strengthening Planner date validation, and fixing a syntax error in `App.js`.

Further details are provided in `AI_USAGE_REPORT.md`.

---

## 11. Data Note

The application currently uses local prototype data stored in `src/data/appData.js`.

Student, course, attendance, assessment, GPA, and planner values are used to demonstrate the application's functionality and calculations. They are not connected to the university's live FLEX system or any university backend.

If the application is extended into a production system, these values could be replaced with data retrieved from an appropriate authenticated university service.


