# Task Manager Application

## Description
A React 19 task management application built as a course final project. Demonstrates component composition, state management with useState/useEffect, and LocalStorage persistence for tasks.

## Features
- ✅ Add, edit, delete, and toggle tasks
- ✅ Filter tasks (All, Active, Completed)
- ✅ View count of active tasks
- ✅ Data persists across browser sessions (LocalStorage)
- ✅ Responsive layout with accessible focus states

## Installation Instructions
1) Install dependencies: npm install
2) Start the dev server: npm run dev (open the shown localhost URL, defaults to 5173)
3) Build for production: npm run build
4) Preview production build: npm run preview

## How to Use
1) Add a task using the input and Add button
2) Toggle completion with the checkbox
3) Edit a task via the Edit button (Save or Cancel to exit)
4) Delete a task with the Delete button
5) Switch filters: All / Active / Completed
6) Refresh the page to confirm tasks persist via LocalStorage

## Component List with Responsibilities
| Component | Responsibility |
| --- | --- |
| App | Owns all state (tasks, filter, editingId) and handlers; passes props to children |
| Header | Displays title/subtitle |
| TaskInput | Captures new task text and invokes add handler |
| FilterBar | Shows filter buttons and updates current filter |
| TaskCounter | Displays active (incomplete) task count |
| TaskList | Applies filter and renders list or empty state |
| TaskItem | Renders a task in view/edit modes; handles toggle/edit/delete actions |
| main.jsx | Entry point; mounts App inside StrictMode |

## Technology Stack (optional)
- React 19 with Vite
- CSS (no UI frameworks)
- LocalStorage for persistence

## State Management (optional)
- Single source of truth in App using useState
- Side effects handled with useEffect (load/save tasks)
- No external state libraries; no Context/Redux/useReducer per PRD

## Browser Support (optional)
- Modern evergreen browsers (Chrome, Firefox, Safari, Edge, latest two versions)

## Author and Date (optional)
- Author: Project team
- Date: 24 January 2026
