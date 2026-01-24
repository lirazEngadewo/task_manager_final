# Product Requirements Document (PRD)

## React Task Manager Application - Course Final Project



**Version:** 2.1 (Simplified Course Edition)

**Status:** Final

**Date:** January 2026

**Framework:** React 19 + Vite



---



## 1. Product Goals



### 1.1 Project Objective

Develop a **Task Manager Application** as a React course final project. The application demonstrates React fundamentals: component composition, state management with useState/useEffect, and browser LocalStorage.



### 1.2 Learning Outcomes

- Build React functional components with proper responsibility separation

- Manage state using only `useState` and `useEffect` hooks

- Implement data persistence using LocalStorage

- Create responsive, keyboard-accessible UIs

- Handle user interactions and form submissions



### 1.3 Project Scope

**Required:**

- Add, edit, delete, toggle, and filter tasks

- Active tasks counter

- Data persists across browser sessions

- Responsive layout



**NOT Required:**

- Backend/API

- User authentication

- Task due dates or priorities

- Confirmation dialogs

- Undo/redo



---



## 2. Functional Requirements



### 2.1 Add Tasks

Users can create new tasks by typing text and clicking "Add" or pressing Enter.



**Acceptance Criteria:**

- [ ] "Add Task" button is disabled when input is empty

- [ ] Pressing Enter in the input field submits the task

- [ ] Upon submission, input field clears

- [ ] New task appears in list with unique ID

- [ ] New tasks have `completed: false` by default

- [ ] Task is saved to localStorage



### 2.2 Toggle Task Completion

Users can mark tasks as complete/incomplete by clicking a checkbox.



**Acceptance Criteria:**

- [ ] Each task has a checkbox

- [ ] Clicking checkbox toggles `completed` status

- [ ] Completed tasks display with strikethrough and gray color

- [ ] Incomplete tasks display normally

- [ ] Completion status saves immediately to localStorage



### 2.3 Edit Tasks

Users can modify task text after creation.



**Acceptance Criteria:**

- [ ] Each task has an "Edit" button

- [ ] Clicking Edit enters edit mode (input field appears with current text)

- [ ] Only one task in edit mode at a time

- [ ] Clicking "Save" or pressing Enter saves changes and exits edit mode

- [ ] Clicking "Cancel" button exits edit mode without saving

- [ ] Cannot save empty task text

- [ ] Completed status is preserved during edit

- [ ] Edit change saves immediately to localStorage



### 2.4 Delete Tasks

Users can permanently remove tasks from the list.



**Acceptance Criteria:**

- [ ] Each task has a "Delete" button

- [ ] Clicking Delete removes task immediately

- [ ] Deleted task is removed from localStorage

- [ ] Delete button has visual warning (red color or similar)



### 2.5 Filter Tasks

Users can view tasks by completion status.



**Acceptance Criteria:**

- [ ] Filter bar with three buttons: "All", "Active", "Completed"

- [ ] "All" displays all tasks

- [ ] "Active" displays only incomplete tasks

- [ ] "Completed" displays only completed tasks

- [ ] Active filter button is visually highlighted

- [ ] Clicking a filter updates the displayed list immediately

- [ ] Filtering does NOT delete tasks from localStorage



### 2.6 Active Tasks Counter

Display count of incomplete tasks.



**Acceptance Criteria:**

- [ ] Counter shows number of tasks with `completed: false`

- [ ] Updates immediately when task status changes

- [ ] Updates when tasks are added/deleted/edited

- [ ] Display format: "Active: X" or similar



---



## 3. Technical Constraints



### 3.1 React & JavaScript

- **React:** 19.0+

- **Components:** Functional components only (no class components)

- **Hooks:** `useState` and `useEffect` are the primary tools

- Do NOT use: `useReducer`, `useContext`, `useCallback`, `useMemo`

- **Routing:** No external routing libraries allowed. The application is a single-page app with no routing.

- **JavaScript:** ES6+ (const, let, arrow functions, destructuring, spread operator)



### 3.2 State Management

**Single Source of Truth (App.jsx):**

- `tasks` - Array of task objects (single source of truth)

- `filter` - Current filter (All/Active/Completed)

- `editingId` - ID of task in edit mode (or null)



These three pieces of state live in `App.jsx` and are passed to child components via props.



**Component-Level State (Permitted):**

Local UI state is allowed within specific components for transient values:

- TaskInput may have `inputValue` state for the current input field

- Other components may manage local UI state as needed



**Rule:** Task data (tasks, filter, editingId) is single-sourced in App.jsx. Other components receive data via props and communicate back through event handler callbacks.



### 3.3 Data Persistence

- **Storage:** Browser LocalStorage API

- **Key:** `taskManagerAppTasks`

- **Data Format:** JSON array of tasks

- **Save Timing:** Immediately after every state change

- **Load Timing:** On app mount



**Task Object Structure:**

```

{

id: "task-1705929600000", // Unique ID (timestamp works fine)

text: "Buy groceries", // Task description

completed: false, // Boolean status

createdAt: 1705929600000 // Optional timestamp

}

```



### 3.4 Code Quality

- **Zero console errors or warnings**

- Code passes ESLint

- Formatted with Prettier

- **Naming:**

- Components: PascalCase (App, TaskItem)

- Functions/variables: camelCase (addTask, handleClick)

- Constants: UPPER_SNAKE_CASE (STORAGE_KEY)

- Comments on complex logic



### 3.5 Implementation & Quality Notes (Non-functional)



The following recommendations enhance robustness and user experience without expanding project scope:



**Input Validation:**

- Use `.trim()` on input text to prevent adding tasks that are empty or contain only whitespace

- This prevents blank or space-only tasks from being saved



**LocalStorage Hardening:**

- If LocalStorage data is invalid or corrupted, gracefully initialize the app with an empty array `[]` instead of crashing

- Wrap localStorage reads in a try-catch block and validate the data format



**Empty States:**

- When no tasks are available (or no tasks match the current filter), display a simple message such as "No tasks to show"

- Improves UX by clarifying that the app is working correctly



**Unique IDs:**

- Generate task IDs using a timestamp with a random suffix (e.g., `task-${Date.now()}-${Math.random()}`) to significantly reduce collision risk

- Avoids issues if multiple tasks are created in rapid succession



**Task Ordering (Optional UI Choice):**

- New tasks may be added to the top of the list for improved user experience

- Alternatively, add to the end of the list—choose based on UX preference



---



## 4. Component Architecture (4-5 Components)



**Single Source of Truth:** `App.jsx` owns all task state.



### Component Hierarchy



```

App.jsx (State Owner)

├── Header.jsx

├── TaskInput.jsx

├── FilterBar.jsx

├── TaskCounter.jsx

└── TaskList.jsx

└── TaskItem.jsx (Multiple)

```



---



### 4.1 App.jsx



**Responsibility:** Manage all state, handlers, localStorage sync.



**State:**

```

const [tasks, setTasks] = useState([])

const [filter, setFilter] = useState('All')

const [editingId, setEditingId] = useState(null)

```



**useEffect Hooks:**

- One to load from localStorage on mount

- One to save to localStorage when tasks change



**Handlers:**

- `addTask(text)` - Create task with unique ID

- `deleteTask(id)` - Remove task

- `toggleTask(id)` - Toggle completed

- `editTask(id, newText)` - Update text

- `setFilter(type)` - Update filter

- `setEditingId(id)` - Enter/exit edit mode



**Renders:** All child components, passing state and handlers as props.



---



### 4.2 Header.jsx



**Props:** None



**Renders:** Application title ("Task Manager")



---



### 4.3 TaskInput.jsx



**Props:**

- `onAddTask` - Callback function `(text) => void`



**State:**

- `const [inputValue, setInputValue] = useState('')`



**Behavior:**

- Input field + "Add Task" button

- Button disabled when input is empty

- Clear input after adding

- Support Enter key submission



---



### 4.4 FilterBar.jsx



**Props:**

- `currentFilter` - Active filter value

- `onFilterChange` - Callback `(filter) => void`



**Renders:**

- Three buttons: "All", "Active", "Completed"

- Highlight active filter



---



### 4.5 TaskCounter.jsx



**Props:**

- `activeCount` - Number of incomplete tasks



**Renders:**

- "Active: X" format



---



### 4.6 TaskList.jsx



**Props:**

- `tasks` - Array to display

- `editingId` - Task in edit mode

- Handlers: `onToggle`, `onDelete`, `onEdit`, `onStartEdit`, `onCancelEdit`



**Behavior:**

- Maps tasks → renders TaskItem for each

- Shows empty state if no tasks



---



### 4.7 TaskItem.jsx



**Props:**

- `task` - Task object

- `isEditing` - Boolean

- Handlers: `onToggle`, `onDelete`, `onEdit`, `onStartEdit`, `onCancelEdit`



**Normal Mode:**

- Checkbox | Task text | Edit button | Delete button



**Edit Mode:**

- Input field | Save button | Cancel button



---



### 4.8 Data Flow



```

App State → Props Down → Child Components

↑

↓

Callbacks Up (event handlers)

↓

App Updates State → Triggers useEffect → Saves to localStorage

```



**Simple:** Every component update → re-render → localStorage sync.



---



## 5. Technology Stack



### Required

- **React:** 19.0+

- **Build Tool:** Vite

- **Language:** JavaScript (ES6+)

- **Storage:** Browser LocalStorage

- **Styling:** Plain CSS or CSS Modules

- **Layout:** Flexbox



### Development Tools

- Node.js & npm

- VS Code (recommended)

- Git for version control



---



## 6. UI/UX Requirements



### Layout



```

┌─────────────────────────────────────┐

│ Task Manager │ Header

├─────────────────────────────────────┤

│ [Input field] [Add Button] │ TaskInput

├─────────────────────────────────────┤

│ [All] [Active] [Completed] │ FilterBar

├─────────────────────────────────────┤

│ Active: 2 │ TaskCounter

├─────────────────────────────────────┤

│ ☐ Buy groceries [Edit] [Delete] │

│ ☑ Complete report [Edit] [Delete] │ TaskList/TaskItem

│ ☐ Call dentist [Edit] [Delete] │

└─────────────────────────────────────┘

```



### Visual Styling



| Element | Style |

|---------|-------|

| **Completed Task** | Strikethrough text, gray (#999), opacity 0.6 |

| **Active Task** | Normal text, dark color, full opacity |

| **Active Filter** | Highlighted background, bold text |

| **Edit Mode** | Input field replaces text, Save/Cancel buttons |

| **Responsive** | Works on 320px+ screens, mobile-friendly |



### Accessibility

- Semantic HTML (`<button>`, `<input>`, `<label>`)

- Keyboard navigation (Tab, Enter, Escape)

- Visible focus indicators on all buttons



---



## 7. Definition of Done



Feature is **Done** when:



### Code Quality

- [ ] Zero console errors or warnings

- [ ] Passes ESLint checks

- [ ] Formatted with Prettier

- [ ] Proper naming conventions

- [ ] Comments on complex logic



### Functionality

- [ ] Feature meets ALL acceptance criteria

- [ ] Works on desktop and mobile

- [ ] No broken existing features



### Testing (Manual)

- [ ] Add task works

- [ ] Edit task works

- [ ] Delete task works

- [ ] Toggle completion works

- [ ] Filters work correctly

- [ ] Counter updates

- [ ] Data persists after refresh

- [ ] Tested on 2+ browsers (Chrome, Firefox, Safari, Edge)



### State Management

- [ ] All state in App.jsx

- [ ] useState/useEffect only

- [ ] Proper useEffect dependencies

- [ ] localStorage syncs immediately



### UI/UX

- [ ] Responsive layout

- [ ] Visible focus states on buttons

- [ ] Keyboard accessible (Tab, Enter, Escape)



---



## 8. README.md Requirements



**Definition of Done for README:**



Your README.md must include:



1. **Description** - Clear explanation of what the app does

2. **Installation Instructions** - Step-by-step setup (npm install, npm run dev)

3. **Component List with Responsibilities** - Table showing each component and its purpose

4. **How to Use** - Basic user guide for the app features



**Optional but Recommended:**

- Technology Stack (React 19, Vite, JavaScript, CSS, LocalStorage)

- State Management approach (useState/useEffect)

- Browser Support

- Author and date



### Example Structure

```markdown

# Task Manager Application



A React 19 task management app...



## Features

- ✅ Add, edit, delete tasks...



## Installation

```bash

npm install

npm run dev

```



## Usage

1. Add task...

2. Mark complete...



## Components

[Table of components]



## State Management

- useState for tasks, filter, editingId

- useEffect for localStorage



## Browser Support

- Chrome 90+

- Firefox 88+

- Safari 14+

- Edge 90+

```



---



## 9. Success Criteria



| Criterion | Target |

|-----------|--------|

| All features implemented | 100% |

| Zero console warnings | 0 |

| Code passes ESLint | 0 violations |

| Manual testing passed | All scenarios |

| Responsive design | 320px+ |

| Data persists | Across sessions |

| Keyboard accessible | Tab/Enter/Escape work |



---



## 10. Key Definitions



- **Task:** To-do item with id, text, completed status

- **Filter:** View subset of tasks (All/Active/Completed)

- **LocalStorage:** Browser's local data storage (5-10MB per site)

- **Component:** Reusable React function returning JSX

- **State:** Data that determines what renders

- **Props:** Data/functions passed from parent to child

- **Edit Mode:** When task is in editable input state



---



**Document Version History:**

| Version | Date | Changes |

|---------|------|---------|

| 2.0 | Jan 2026 | Course Edition with Definition of Done |

| 2.1 | Jan 2026 | Simplified - removed advanced features, cleaned scope |



