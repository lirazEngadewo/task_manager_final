# Task Manager Application - Final Project

## Description
A full-featured task management application built with **React 19** and **Vite**. This project demonstrates core React concepts including functional components, state management using hooks (`useState`, `useEffect`), props flow, and data persistence using LocalStorage.

## Features
- ✅ **Core CRUD**: Add new tasks, edit existing descriptions, delete tasks, and toggle completion status.
- ✅ **Filtering System**: Filter tasks by "All", "Active" (incomplete), and "Completed". The active filter is visually highlighted.
- ✅ **Task Counter**: Real-time display of remaining active tasks.
- ✅ **Data Persistence**: Tasks are saved to `LocalStorage` and restored automatically upon page refresh.
- ✅ **UX Improvements**: Support for the `Enter` key to save edits and add tasks.
- ✅ **Responsive Design**: A mobile-first approach ensuring the app works perfectly on mobile, tablet, and desktop.
- ✅ **Bonus Feature**: "Clear Completed" button to remove all finished tasks at once.

## Installation Instructions
1) Install dependencies: npm install
2) Start the dev server: npm run dev 
3) Build for production: npm run build
4) Preview production build: npm run preview

## How to Use
1. Add a Task: Type your task in the input field and click Add or press Enter.
2. Complete/Undo: Click the checkbox next to a task to toggle its completion status.
3. Edit: Click the Edit button to modify a task's text. Save by clicking Save or pressing Enter.
4. Delete: Click the Delete button to remove a task permanently.
5. Filter: Use the All, Active, and Completed buttons to filter your list.
6. Bulk Action: Use the Clear Completed button at the bottom to remove all finished tasks at once.
7. Persistence: Your tasks are automatically saved to LocalStorage—feel free to refresh the page!

## Component List with Responsibilities
| Component | Responsibility |
| --- | --- |
| **App** | Main controller: Manages global state (tasks, filter, editingId), **LocalStorage synchronization**, and the **"Clear Completed" bonus logic**. |
| **Header** | Displays the application title and themed subtitle. |
| **TaskInput** | Captures new task text, performs trimming validation, and invokes the add handler. |
| **FilterBar** | Controls the application's view state by switching between 'All', 'Active', and 'Completed'. |
| **TaskCounter** | Displays the real-time count of active (incomplete) tasks. |
| **TaskList** | Orchestrator: Applies filter logic to the tasks array and renders the list. |
| **TaskItem** | Handles individual task UI, **manages its own internal editing state**, and triggers toggle/edit/delete events. |
| **main.jsx** | Entry point: Mounts the App component within React StrictMode. |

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
- Author: liraz engadewo
- Date: 24 January 2026
