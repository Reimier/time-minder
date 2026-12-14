# Update Logs

## 2026-12-10 — Firebase Realtime Database Integration for Today's Task

- Updated `src/firebase-config.js` to initialize and export `db` via `getDatabase(app)`.
- Created `src/services/tasksDb.js` with `subscribeToTasks`, `createTask`, and `toggleTaskCompleted` using Firebase Realtime Database (`onValue`, `push`, `update`).
- Updated `src/components/Overview/Overview.jsx` to sync Today's Tasks in real time with Firebase Realtime Database and handle loading/error states.
- Updated `src/components/TodaysTasks/TodaysTasks.jsx` and `src/components/TodaysTasks/todaysTasks.css` to display loading, empty, and error states cleanly.
- Updated `src/components/CreateTaskForm/CreateTaskForm.jsx` and `src/components/CreateTaskForm/createTaskForm.css` to persist all task fields (`deadline`, `title`, `description`, `type`, `linkedHabit`, `repeatDays`, `until`) to Firebase and show saving/error states.

## 2026-12-09 — Calendar Picker on Deadline Input

- Updated `src/components/CreateTaskForm/CreateTaskForm.jsx` to use `<input type="datetime-local">` for `Deadline` and wired the calendar icon button to open the native date/time picker via `showPicker()`.
- Updated `src/components/CreateTaskForm/createTaskForm.css` to style `.calendar-btn` and hide the duplicate WebKit indicator icon.

## 2026-12-09 — Simplified Overview Dashboard Code

- Replaced custom inline `<svg>` elements in `SummaryPanel` and `CreateTaskForm` with FontAwesome icons (`fa-cloud-sun`, `fa-calendar`, `fa-xmark`) matching `NavBar`.
- Replaced extra cloud-blob `<div>` elements in `SummaryPanel` with layered CSS gradients directly on `.hero-card`.
- Replaced custom hidden checkbox wrappers in `TodaysTasks` and `CreateTaskForm` with standard HTML `<input type="checkbox">` styled via `accent-color`.
- Simplified `CreateTaskForm` to use standard HTML `<select>` and `<input type="date">` elements and streamlined component props and state.

## 2026-12-09 — Overview Dashboard UI (Pure CSS)

- Added global box-sizing reset and base body styles in `src/index.css`.
- Created `src/components/Overview/Overview.jsx` and `src/components/Overview/overview.css` for the 3-column desktop dashboard layout below the existing `NavBar`.
- Created `src/components/SummaryPanel/SummaryPanel.jsx` and `src/components/SummaryPanel/summaryPanel.css`.
- Created `src/components/TodaysTasks/TodaysTasks.jsx` and `src/components/TodaysTasks/todaysTasks.css`.
- Created `src/components/CreateTaskForm/CreateTaskForm.jsx` and `src/components/CreateTaskForm/createTaskForm.css`.
- Updated `src/App.jsx` to render `<Overview />` below `<NavBar />`.
