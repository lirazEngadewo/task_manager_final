# Implementation Plan: React Task Manager Application

**Based on:** PRD.md v2.1  
**Project Type:** React Course Final Project  
**Target Framework:** React 19 + Vite  
**Timeline:** 7 Phases (Recommended: 1-2 days of focused work)

---

## Overview

This plan breaks down the Task Manager implementation into 7 sequential phases. Each phase builds on the previous one, starting with a clean environment and ending with a fully functional, documented application.

**Key Principles:**
- Use only `useState` and `useEffect` hooks
- All task state lives in `App.jsx` (single source of truth)
- Component-level state allowed for local UI (e.g., `inputValue` in TaskInput)
- No external routing libraries
- No advanced state management (Redux, Context API, useReducer)
- LocalStorage for data persistence

---

## Phase 1: Environment Setup & Clean Slate

### Objective
Initialize a clean Vite project and prepare the folder structure for development.

### Tasks

#### 1.1 Initialize Vite Project
- [x] Run: `npm create vite@latest proykt-gmar -- --template react`
- [x] Navigate to project: `cd proykt-gmar`
- [x] Install dependencies: `npm install`
- [x] Start dev server: `npm run dev`
- [x] Verify app runs on `http://localhost:5173`

#### 1.2 Clean Up Default Files
Remove unnecessary boilerplate to start fresh:
- [x] Delete `/src/assets/` folder (remove default logo/icon files)
- [x] Delete `/src/App.css` (we'll write our own CSS)
- [x] Clear `/src/index.css` and keep it empty (ready for global reset CSS in Phase 2)
- [x] Replace `/src/App.jsx` with a minimal app structure (see verification section)
- [x] Clean `/public/` folder (remove default favicon if desired)

#### 1.3 Create Component Folder Structure
Create the folder structure for organized components:

```
src/
├── components/
│   ├── Header.jsx
│   ├── TaskInput.jsx
│   ├── FilterBar.jsx
│   ├── TaskCounter.jsx
│   ├── TaskList.jsx
│   └── TaskItem.jsx
├── App.jsx (root component)
├── App.css (main stylesheet)
├── index.css (global styles)
└── main.jsx (entry point - do not modify)
```

- [x] Create `/src/components/` folder
- [x] Create empty placeholder files for all 6 components
  - Each file exports a simple functional component: `export default function ComponentName() { return <div>ComponentName</div> }`

#### 1.4 Verify File Structure
- [x] Run: `npm run dev`
- [x] Confirm app still runs without errors
- [x] Check terminal for any ESLint or import warnings
- [x] Confirm `/src/components/` folder exists with all 6 component files

### How to Verify Phase 1 Completion

**Checklist:**
1. ✅ `npm run dev` runs without errors
2. ✅ Browser loads React app successfully
3. ✅ Console is clean (no warnings or errors)
4. ✅ File structure matches the plan:
   - `/src/components/` folder exists
   - All 6 component files are present (Header, TaskInput, FilterBar, TaskCounter, TaskList, TaskItem)
5. ✅ App.jsx is minimal and imports all components (even if they're empty)
6. ✅ Git initialized (optional but recommended): `git init && git add . && git commit -m "Initial setup"`

**Manual Check:**
- Open browser and verify app loads
- Open VS Code terminal and confirm no errors
- Verify all files listed above exist

**✅ PHASE 1 COMPLETE & VERIFIED**

---

## Phase 2: Static Layout (The 'Skeleton')

### Objective
Build the visual structure of the app using JSX and CSS. Use hardcoded data to see the layout before adding state management.

### Tasks

#### 2.1 Create Global CSS Reset
File: `/src/index.css`

This file sets up basic styling for the entire app:
- [x] Add CSS reset (remove default margins/padding)
- [x] Set font family (e.g., system fonts or sans-serif)
- [x] Set base colors and sizes
- [x] Ensure responsive mobile-first approach

**Guidance:** Simple reset with basic colors. No framework or preprocessor needed.

**✅ COMPLETED**

#### 2.2 Implement Header.jsx
File: `/src/components/Header.jsx`

- [x] Display the app title ("Task Manager")
- [x] Center or left-align based on design preference
- [x] Add basic styling (e.g., padding, background color)
- [x] Ensure no interaction needed (static component)

**Guidance:** Simple heading with optional subtitle.

**✅ COMPLETED**

#### 2.3 Implement TaskInput.jsx
File: `/src/components/TaskInput.jsx`

- [x] Create a text input field for task entry
- [x] Add an "Add Task" button next to the input
- [x] Style as a row layout (flexbox)
- [x] Input should be wide, button should be compact
- [x] **No state logic yet** - just the UI structure

**Guidance:** Use `<input type="text" placeholder="Enter a task...">` and `<button>Add Task</button>`. Props are not yet wired.

**✅ COMPLETED**

#### 2.4 Implement FilterBar.jsx
File: `/src/components/FilterBar.jsx`

- [x] Create three filter buttons: "All", "Active", "Completed"
- [x] Display as a horizontal row (flexbox)
- [x] Style buttons with clear visual separation
- [x] One button should be "highlighted" to show current filter (hardcoded "All" for now)
- [x] **No click handlers yet** - just the UI

**Guidance:** Three `<button>` elements. Use different background/border to show "active" state.

**✅ COMPLETED**

#### 2.5 Implement TaskCounter.jsx
File: `/src/components/TaskCounter.jsx`

- [x] Display text like "Active: X" where X is hardcoded to 2 for now
- [x] Simple text display with optional styling

**Guidance:** One `<div>` or `<p>` with hardcoded counter value.

**✅ COMPLETED**

#### 2.6 Implement TaskList.jsx
File: `/src/components/TaskList.jsx`

- [x] Create a container for multiple tasks
- [x] Use `.map()` to render hardcoded task array
  ```
  const hardcodedTasks = [
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Complete report", completed: true },
    { id: 3, text: "Call dentist", completed: false }
  ]
  ```
- [x] Render `<TaskItem>` for each task
- [x] Pass task object as a prop to TaskItem

**Guidance:** Simple container with a `.map()` loop. No filtering logic yet.

**✅ COMPLETED**

#### 2.7 Implement TaskItem.jsx
File: `/src/components/TaskItem.jsx`

- [x] Receive `task` prop from TaskList
- [x] Display: Checkbox | Task text | Edit button | Delete button
- [x] Style completed tasks with strikethrough and gray color
- [x] Style incomplete tasks normally
- [x] **No click handlers yet** - just the UI layout

**Guidance:** 
```
Layout: <input type="checkbox"> <span>Task text</span> <button>Edit</button> <button>Delete</button>
Styling: If task.completed is true, add strikethrough and opacity/color changes
```

**✅ COMPLETED**

#### 2.8 Wire Components into App.jsx
File: `/src/App.jsx`

- [x] Import all 6 components
- [x] Create a hardcoded tasks array with 3 sample tasks
- [x] Define layout structure as per PRD mockup:
  1. Header at the top
  2. TaskInput below Header
  3. FilterBar below TaskInput
  4. TaskCounter below FilterBar
  5. TaskList below TaskCounter
- [x] Pass hardcoded tasks to TaskList and TaskCounter
- [x] Create App.css with main layout styles (Flexbox, responsive)

**Guidance:** 
- Use a container div with flexbox column layout
- Ensure vertical stacking on mobile (column)
- Each section should have padding/margin
- TaskList should be scrollable if needed

**✅ COMPLETED**

#### 2.9 Style CSS for Responsiveness
File: `/src/App.css`

- [x] Main app container: flexbox, centered, max-width
- [x] Responsive padding/margins
- [x] Mobile-first approach (320px+)
- [x] Ensure layout works on mobile, tablet, desktop
- [x] Strikethrough style for completed tasks

**Guidance:**
- Use media queries for larger screens if needed
- Ensure all elements are touch-friendly on mobile
- Test with browser dev tools (responsive mode)

**✅ COMPLETED**

### How to Verify Phase 2 Completion

**Browser Visual Check:**
1. ✅ Open `http://localhost:5173` in browser
2. ✅ Verify header displays "Task Manager"
3. ✅ Verify input field + Add button are visible
4. ✅ Verify three filter buttons ("All", "Active", "Completed")
5. ✅ Verify "Active: 2" counter is displayed
6. ✅ Verify three hardcoded tasks appear in the list:
   - "Buy groceries" (incomplete, normal style)
   - "Complete report" (completed, strikethrough + gray)
   - "Call dentist" (incomplete, normal style)
7. ✅ Each task shows: checkbox | text | Edit button | Delete button
8. ✅ Layout is vertical (stacked)
9. ✅ Responsive on mobile (use browser dev tools)

**Code Quality Check:**
1. ✅ No console errors or warnings
2. ✅ All components render without errors
3. ✅ CSS is in `/src/App.css` and `/src/index.css`
4. ✅ No state logic yet (no `useState` calls)

**Styling Check:**
1. ✅ Completed tasks have strikethrough
2. ✅ Completed tasks are grayed out
3. ✅ Buttons have visible focus states (for accessibility)
4. ✅ Layout is responsive (test at 320px, 768px, 1024px widths)

**Manual Interaction Check:**
- Clicking buttons does nothing yet (expected)
- Input field accepts text (browser default)
- Checkbox can be clicked but does nothing (expected)

**✅ PHASE 2 COMPLETE & VERIFIED**

---

## Phase 3: Centralizing State in App.jsx

### Objective
Move from hardcoded data to React state. Initialize state in App.jsx and pass it down to child components via props.

### Tasks

#### 3.1 Initialize State in App.jsx
File: `/src/App.jsx`

- [x] Import `useState` from React at the top
- [x] Create three state variables:
  ```
  const [tasks, setTasks] = useState([
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Complete report", completed: true },
    { id: 3, text: "Call dentist", completed: false }
  ])
  const [filter, setFilter] = useState('All')
  const [editingId, setEditingId] = useState(null)
  ```
- [x] Verify console has no warnings related to state

**Guidance:** These three pieces of state are the "single source of truth" for the app. All other components will receive these as props.

**✅ COMPLETED**

#### 3.2 Pass State as Props to Child Components
File: `/src/App.jsx`

- [x] Pass `tasks` prop to `<TaskList tasks={tasks} />`
- [x] Pass `filter` prop to `<FilterBar currentFilter={filter} />`
- [x] Pass `editingId` prop to `<TaskList editingId={editingId} />`
- [x] Calculate and pass `activeCount` to `<TaskCounter activeCount={activeCount} />`
  - `activeCount` should be the number of tasks where `completed === false`

**Guidance:** Use `.filter()` to count active tasks:
```
const activeCount = tasks.filter(task => !task.completed).length
```

**✅ COMPLETED**

#### 3.3 Update TaskList to Use Props
File: `/src/components/TaskList.jsx`

- [x] Receive `tasks` prop (instead of hardcoded array)
- [x] Use `tasks.map()` to render TaskItem components
- [x] Pass entire `task` object to each TaskItem
- [x] Pass `editingId` prop to each TaskItem (so TaskItem knows which task is being edited)

**Guidance:** TaskList should now be dynamic based on the tasks array passed from App.

**✅ COMPLETED**

#### 3.4 Update TaskCounter to Use Props
File: `/src/components/TaskCounter.jsx`

- [x] Receive `activeCount` prop from App
- [x] Display "Active: {activeCount}" using the prop instead of hardcoded value

**Guidance:** Simple prop substitution.

**✅ COMPLETED**

#### 3.5 Update FilterBar to Use Props
File: `/src/components/FilterBar.jsx`

- [x] Receive `currentFilter` prop from App
- [x] Highlight the button matching `currentFilter` (CSS class or inline style)
- [x] Do not add click handlers yet (Phase 5)

**Guidance:** Use conditional rendering or className to highlight the active filter button.

**✅ COMPLETED**

#### 3.6 Verify State Wiring
- [x] Open React DevTools (browser extension) if available
- [x] Inspect App component and verify state shows:
  - `tasks` array with 3 items
  - `filter` = 'All'
  - `editingId` = null
- [x] Confirm console has no errors

**✅ COMPLETED**

### How to Verify Phase 3 Completion

**React DevTools Check (if installed):**
1. ✅ Open React DevTools browser extension
2. ✅ Select `<App>` component
3. ✅ Verify state shows:
   - `tasks` (array of 3 objects)
   - `filter` ('All')
   - `editingId` (null)

**Visual Check:**
1. ✅ App still renders the same layout as Phase 2
2. ✅ Active counter shows "Active: 2" (calculated from state)
3. ✅ All tasks appear in the list (from state)
4. ✅ Filter buttons still visible (filter state exists but not used yet)

**Console Check:**
1. ✅ No errors or warnings
2. ✅ No "missing prop" warnings

**Code Structure Check:**
1. ✅ App.jsx has `useState` for tasks, filter, editingId
2. ✅ App passes these as props to child components
3. ✅ Child components receive and use props (no longer hardcoded)

**✅ PHASE 3 COMPLETE & VERIFIED**

---

## Phase 4: Core Handlers (Dynamic Logic)

### Objective
Implement the core event handlers for adding, deleting, and toggling tasks. Wire handlers to components via props.

### Tasks

#### 4.1 Implement addTask Handler
File: `/src/App.jsx`

- [x] Create a handler function:
  ```
  const addTask = (text) => {
    // 1. Trim the text
    const trimmedText = text.trim()
    
    // 2. Validate (do nothing if empty)
    if (!trimmedText) return
    
    // 3. Create unique ID (timestamp + random)
    const newId = `task-${Date.now()}-${Math.random()}`
    
    // 4. Create new task object
    const newTask = { id: newId, text: trimmedText, completed: false }
    
    // 5. Add to tasks array at the top (prepend)
    setTasks(prev => [newTask, ...prev])
  }
  ```
- [x] Pass `onAddTask={addTask}` prop to `<TaskInput>`

**Guidance:** This handler includes the `.trim()` validation as per PRD section 3.5.

**✅ COMPLETED**

#### 4.2 Implement deleteTask Handler
File: `/src/App.jsx`

- [x] Create a handler function:
  ```
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }
  ```
- [x] Pass `onDelete={deleteTask}` prop to `<TaskList>` (which passes to `<TaskItem>`)

**Guidance:** Simple filter to remove the task by ID.

**✅ COMPLETED**

#### 4.3 Implement toggleTask Handler
File: `/src/App.jsx`

- [x] Create a handler function:
  ```
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }
  ```
- [x] Pass `onToggle={toggleTask}` prop to `<TaskList>` (which passes to `<TaskItem>`)

**Guidance:** Map through tasks and flip the `completed` boolean for the target task.

**✅ COMPLETED**

#### 4.4 Wire Handlers to TaskInput.jsx
File: `/src/components/TaskInput.jsx`

- [x] Receive `onAddTask` prop from App
- [x] Create local state `inputValue` with `useState`
- [x] On "Add Task" button click:
  - Call `onAddTask(inputValue)`
  - Clear input: `setInputValue('')`
- [x] Support Enter key:
  - On `<input>` keydown event, check if key === "Enter"
  - If so, call same logic as button click
- [x] Disable "Add Task" button when input is empty

**✅ COMPLETED**

**Guidance:** 
```
onClick={() => { onAddTask(inputValue); setInputValue(''); }}
onKeyDown={(e) => { if (e.key === 'Enter') { /* same logic */ } }}
disabled={inputValue.trim() === ''}
```

#### 4.5 Wire toggleTask to TaskItem.jsx
File: `/src/components/TaskItem.jsx`

- [x] Receive `onToggle` prop from TaskList
- [x] On checkbox change:
  - Call `onToggle(task.id)`

**✅ COMPLETED**

**Guidance:**
```
<input 
  type="checkbox" 
  checked={task.completed}
  onChange={() => onToggle(task.id)}
/>
```

#### 4.6 Wire deleteTask to TaskItem.jsx
File: `/src/components/TaskItem.jsx`

- [x] Receive `onDelete` prop from TaskList
- [x] On Delete button click:
  - Call `onDelete(task.id)`

**✅ COMPLETED**

**Guidance:**
```
<button onClick={() => onDelete(task.id)}>Delete</button>
```

#### 4.7 Test Handlers Manually
- [ ] Type a task and click "Add Task" → new task appears at the top of the list
- [ ] Add another task → appears at the top, previous task moves down
- [ ] Try adding an empty task → nothing happens (button is disabled)
- [ ] Click checkbox on a task → strikethrough appears/disappears
- [ ] Delete a task → task disappears from list
- [ ] Verify active counter updates when tasks are added/deleted/toggled

### How to Verify Phase 4 Completion

**Functional Testing (Manual in Browser):**
1. ✅ **Add Task - Appears at Top:**
   - Type "Task 1" in input
   - Click "Add Task"
   - Task appears at the top of the list
   - Input clears
   - Type "Task 2" in input
   - Click "Add Task"
   - Task 2 appears at top, Task 1 moves down
2. ✅ **Empty Input Protection:**
   - Try clicking "Add Task" with empty input
   - Button should be disabled (grayed out)
   - Nothing happens
3. ✅ **Whitespace Trimming:**
   - Type "   spaces   " (with leading/trailing spaces)
   - Click "Add Task"
   - Task appears with trimmed text
4. ✅ **Toggle Completion:**
   - Click checkbox on a task
   - Task gets strikethrough + gray color
   - Click again → strikethrough removed
5. ✅ **Delete Task:**
   - Click Delete button on a task
   - Task disappears immediately
6. ✅ **Active Counter:**
   - Add a task → counter updates
   - Toggle completion → counter updates
   - Delete a task → counter updates
7. ✅ **Enter Key in Input:**
   - Type task text
   - Press Enter
   - Task is added at top (same as clicking button)

**Console Check:**
1. ✅ No errors or warnings
2. ✅ No "missing handler" warnings

**Code Structure Check:**
1. ✅ App.jsx has all handlers (addTask, deleteTask, toggleTask)
2. ✅ Handlers are passed as props to components
3. ✅ TaskInput has local `inputValue` state
4. ✅ No state changes are broken (state updates correctly)

---

## Phase 5: Remaining Logic (Filtering & Editing)

### Objective
Implement filtering logic and edit mode functionality. Ensure all core features from the PRD work correctly.

### Tasks

#### 5.1 Implement Filter Switching Logic
File: `/src/App.jsx`

- [x] Create a handler function:
  ```
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
  }
  ```
- [x] Pass `onFilterChange={handleFilterChange}` prop to `<FilterBar>`

**✅ COMPLETED**

#### 5.2 Wire FilterBar Click Handlers
File: `/src/components/FilterBar.jsx`

- [x] Receive `onFilterChange` prop from App
- [x] On each filter button click:
  - Call `onFilterChange('All')` or `onFilterChange('Active')` or `onFilterChange('Completed')`
- [x] Highlight the button matching `currentFilter` prop

**✅ COMPLETED**

**Guidance:**
```
<button 
  onClick={() => onFilterChange('All')}
  className={currentFilter === 'All' ? 'active' : ''}
>All</button>
```

#### 5.3 Implement Filter Display Logic
File: `/src/components/TaskList.jsx`

- [x] Receive `filter` prop from App
- [x] Filter the tasks before rendering:
  ```
  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed
    if (filter === 'Completed') return task.completed
    return true // 'All'
  })
  ```
- [x] Render filtered tasks: `filteredTasks.map(...)`

**✅ COMPLETED**

**Guidance:** Filter logic is done in TaskList, not in App. This keeps App cleaner.

#### 5.4 Create startEdit Handler
File: `/src/App.jsx`

- [x] Create a handler function:
  ```
  const startEdit = (id) => {
    setEditingId(id)
  }
  ```
- [x] Pass as prop: `onStartEdit={startEdit}`

**✅ COMPLETED**

#### 5.5 Create cancelEdit Handler
File: `/src/App.jsx`

- [x] Create a handler function:
  ```
  const cancelEdit = () => {
    setEditingId(null)
  }
  ```
- [x] Pass as prop: `onCancelEdit={cancelEdit}`

**✅ COMPLETED**

#### 5.6 Implement editTask Handler
File: `/src/App.jsx`

- [x] Create a handler function:
  ```
  const editTask = (id, newText) => {
    const trimmedText = newText.trim()
    if (!trimmedText) return // Don't save empty text
    
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, text: trimmedText } : task
    ))
    setEditingId(null) // Exit edit mode
  }
  ```
- [x] Pass as prop: `onEdit={editTask}`

**✅ COMPLETED**

**Guidance:** Similar to addTask, includes `.trim()` validation and exits edit mode on save.

#### 5.7 Update TaskItem for Edit Mode
File: `/src/components/TaskItem.jsx`

- [x] Receive props: `isEditing`, `onStartEdit`, `onEdit`, `onCancelEdit`
- [x] Create local state for edit input:
  ```
  const [editText, setEditText] = useState(task.text)
  ```
- [x] Render two modes:
  
  **Normal Mode** (when `!isEditing`):
  - Checkbox | Task text | Edit button | Delete button
  
  **Edit Mode** (when `isEditing`):
  - Input field (with current text) | Save button | Cancel button

- [x] Edit button click:
  - Call `onStartEdit(task.id)`
  - Set `editText` to current task text
  
- [x] Save button click:
  - Call `onEdit(task.id, editText)`
  - If successful, exits edit mode automatically
  
- [x] Cancel button click:
  - Call `onCancelEdit()`
  - Reset `editText` to original
  
- [x] Support Enter key in edit input:
  - On keydown, if key === "Enter", call save logic

**✅ COMPLETED**

**Guidance:**
- Two separate return statements (one for normal, one for edit)
- Or use conditional rendering with `isEditing ? <edit> : <normal>`

#### 5.8 Wire Edit Handlers in TaskList and TaskItem
File: `/src/components/TaskList.jsx`

- [x] Pass handlers to TaskItem:
  - `onStartEdit`, `onEdit`, `onCancelEdit`
- [x] Pass `isEditing={editingId === task.id}` to each TaskItem

File: `/src/components/TaskItem.jsx`

- [x] Use `isEditing` prop to determine which mode to render

**✅ COMPLETED**

#### 5.9 Test Filtering and Editing Manually
- [ ] Click "Active" filter → only incomplete tasks show
- [ ] Click "Completed" filter → only complete tasks show
- [ ] Click "All" filter → all tasks show
- [ ] Click "Edit" button → task enters edit mode (input appears)
- [ ] Change text and click "Save" → text updates, exits edit mode
- [ ] Try editing a task to empty → nothing happens, stays in edit mode
- [ ] Click "Cancel" button → exits edit mode without saving

### How to Verify Phase 5 Completion

**Filtering Tests (Manual in Browser):**
1. ✅ **All Filter:**
   - Click "All" button
   - All tasks appear in the list
   - Button is highlighted
2. ✅ **Active Filter:**
   - Click "Active" button
   - Only incomplete tasks appear
   - Completed tasks are hidden
   - Counter still shows correct active count
3. ✅ **Completed Filter:**
   - Click "Completed" button
   - Only completed tasks appear
   - Incomplete tasks are hidden
4. ✅ **Filter Switching:**
   - Switch between filters multiple times
   - List updates correctly each time
   - No tasks are deleted (they return when switching filters back)

**Editing Tests (Manual in Browser):**
1. ✅ **Start Edit:**
   - Click "Edit" button on a task
   - Task switches to edit mode (input field appears)
   - Input field contains current task text
   - Other tasks remain in normal mode
2. ✅ **Save Changes:**
   - In edit mode, change text
   - Click "Save" button
   - Task exits edit mode with new text
3. ✅ **Empty Text Validation:**
   - In edit mode, clear all text
   - Click "Save" button
   - Nothing happens (still in edit mode)
4. ✅ **Cancel Edit:**
   - In edit mode, change text
   - Click "Cancel" button
   - Task exits edit mode with original text (changes discarded)
5. ✅ **Enter Key Save:**
   - In edit mode, change text
   - Press Enter
   - Task saves and exits edit mode
6. ✅ **One Edit at a Time:**
   - Click "Edit" on task 1
   - Click "Edit" on task 2
   - Task 1 exits edit mode, task 2 enters
   - Only one task in edit mode at a time

**Console Check:**
1. ✅ No errors or warnings
2. ✅ No state-related errors

**Code Structure Check:**
1. ✅ App.jsx has all handlers wired
2. ✅ TaskList filters tasks based on `filter` prop
3. ✅ TaskItem can switch between normal and edit modes
4. ✅ All edit handlers work correctly

---

## Phase 6: Persistence (LocalStorage)

### Objective
Add LocalStorage integration to save and load tasks across browser sessions.

### Tasks

#### 6.1 Add Load Effect Hook
File: `/src/App.jsx`

- [x] Import `useEffect` from React (if not already imported)
- [x] Create a `useEffect` for loading data on app mount:
  ```
  useEffect(() => {
    try {
      const stored = localStorage.getItem('taskManagerAppTasks')
      if (stored) {
        const parsed = JSON.parse(stored)
        setTasks(parsed)
      }
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error)
      // Silently fail - tasks remain as empty array
    }
  }, []) // Empty dependency array = runs once on mount
  ```

**✅ COMPLETED**

**Guidance:**
- This effect runs ONCE when the app loads
- It loads tasks from localStorage if they exist
- If localStorage is corrupted, it gracefully falls back to empty array
- Try-catch prevents crashes

#### 6.2 Add Save Effect Hook
File: `/src/App.jsx`

- [x] Create a `useEffect` for saving data whenever tasks change:
  ```
  useEffect(() => {
    localStorage.setItem('taskManagerAppTasks', JSON.stringify(tasks))
  }, [tasks]) // Dependency array = runs whenever tasks change
  ```

**✅ COMPLETED**

**Guidance:**
- This effect runs every time `tasks` state changes
- It saves the entire tasks array to localStorage as JSON
- localStorage is synchronous, so no need for promises
- Runs automatically: add, delete, toggle, edit all save

#### 6.3 Test LocalStorage Manually
- [x] Add a task
- [x] Refresh the page (Cmd+R or Ctrl+R)
- [x] Task persists after refresh
- [x] Toggle a task to completed
- [x] Refresh the page
- [x] Completed status persists
- [x] Delete all tasks
- [x] Refresh the page
- [x] List is empty
- [x] Add new tasks
- [x] Refresh → new tasks persist

**✅ COMPLETED**

#### 6.4 Test LocalStorage Hardening (optional)
- [x] Open browser DevTools (F12) → Console
- [x] Run: `localStorage.setItem('taskManagerAppTasks', 'invalid json')`
- [x] Refresh the page
- [x] App should load with empty tasks (not crash)

**✅ COMPLETED**

### How to Verify Phase 6 Completion

**LocalStorage Persistence Tests (Manual in Browser):**
1. ✅ **Add Task and Refresh:**
   - Add task "Test persistence"
   - Press Cmd+R (Mac) or Ctrl+R (Windows) to refresh
   - Task is still there
2. ✅ **Edit Task and Refresh:**
   - Edit a task to new text
   - Refresh the page
   - New text persists
3. ✅ **Toggle and Refresh:**
   - Toggle a task to completed
   - Refresh the page
   - Completed status persists
4. ✅ **Delete and Refresh:**
   - Delete a task
   - Refresh the page
   - Task is still gone
5. ✅ **Filter Persistence (optional):**
   - Select "Active" filter
   - Refresh the page
   - Note: Filter may reset to "All" (acceptable - only tasks need to persist)

**LocalStorage Hardening Test (Manual in DevTools):**
1. ✅ **Corrupt localStorage (simulate):**
   - Open DevTools → Console
   - Type: `localStorage.setItem('taskManagerAppTasks', 'bad data')`
   - Refresh the page
   - App loads with empty list (no crash)

**Console Check:**
1. ✅ No errors related to localStorage
2. ✅ No JSON parse errors
3. ✅ No other console errors

**Code Structure Check:**
1. ✅ App.jsx has two useEffect hooks (load + save)
2. ✅ Load effect has empty dependency array `[]`
3. ✅ Save effect has `[tasks]` dependency array
4. ✅ Both effects are wrapped in try-catch or have error handling
5. ✅ localStorage key is consistent: `'taskManagerAppTasks'`

---

## Phase 7: Final Polish & README

### Objective
Add final UX touches and write comprehensive documentation. Prepare project for submission.

### Tasks

#### 7.1 Add Empty State Message
File: `/src/components/TaskList.jsx`

- [x] Check if `filteredTasks.length === 0`
- [x] If no tasks, render a simple message:
  ```
  {filteredTasks.length === 0 ? (
    <div className="empty-state">
      <p>No tasks to show</p>
    </div>
  ) : (
    filteredTasks.map(...)
  )}
  ```

File: `/src/App.css`

- [x] Add styling for empty state:
  ```
  .empty-state {
    text-align: center;
    padding: 2rem;
    color: #999;
  }
  ```

**✅ COMPLETED**

**Guidance:** This improves UX by clarifying that the app is working (not broken).

#### 7.2 Final CSS Polish
File: `/src/App.css`

Review and refine styling:
- [ ] Completed tasks have clear strikethrough (text-decoration: line-through)
- [ ] Completed tasks are gray and slightly transparent (color: #999, opacity: 0.6)
- [ ] Edit mode styling is clear (input field highlighted, buttons visible)
- [ ] All buttons have visible focus states (outline or border on focus)
- [ ] Responsive layout works on mobile (320px+), tablet (768px), desktop (1024px+)
- [ ] All text is readable (sufficient contrast)
- [ ] Padding and spacing are consistent

**Guidance:** Use browser DevTools to test responsive design at different breakpoints.

#### 7.3 Verify No Console Warnings
File: All files

- [ ] Run the app: `npm run dev`
- [ ] Open browser DevTools Console (F12)
- [ ] Verify:
  - [ ] Zero ESLint warnings
  - [ ] Zero runtime errors
  - [ ] Zero React warnings (unused imports, missing dependencies, etc.)

**Guidance:** Fix any warnings before moving to README.

#### 7.4 Create Comprehensive README.md
File: `/README.md` (in project root)

**✅ COMPLETED**

Write a README with the following **required** sections (as per PRD):
1. **Description** - Clear explanation of what the app does
2. **Installation Instructions** - Step-by-step setup
3. **Component List with Responsibilities** - Table showing each component and its purpose
4. **How to Use** - Basic user guide

**Optional sections (recommended):**
- Technology Stack
- State Management approach
- Browser Support
- Author and date

**Structure template:**
```markdown
# Task Manager Application

## Description
A React 19 task management application built as a course final project. 
Demonstrates React fundamentals: component composition, state management with useState/useEffect, 
and browser LocalStorage persistence.

## Features
- ✅ Add, edit, delete, and toggle tasks
- ✅ Filter tasks (All, Active, Completed)
- ✅ View count of active tasks
- ✅ Data persists across browser sessions
- ✅ Responsive design (mobile-friendly)

## Installation & Setup

### Prerequisites
- Node.js (v16+) and npm installed

### Steps
1. Clone or download the project
2. Navigate to project folder: `cd proykt-gmar`
3. Install dependencies: `npm install`
4. Start dev server: `npm run dev`
5. Open browser to `http://localhost:5173`

## Component List with Responsibilities

| Component | Purpose |
|-----------|---------|
| App.jsx | Root component; manages all state (tasks, filter, editingId); handles all core logic |
| Header.jsx | Displays app title |
| TaskInput.jsx | Input field + Add button; local state for current input value |
| FilterBar.jsx | Three filter buttons (All, Active, Completed); allows filter switching |
| TaskCounter.jsx | Displays count of active (incomplete) tasks |
| TaskList.jsx | Container for task list; filters tasks based on current filter; renders TaskItem for each |
| TaskItem.jsx | Individual task display; checkbox for toggle; Edit/Delete buttons; edit mode with input field |

## How to Use

1. **Add a Task:**
   - Type task description in the input field
   - Click "Add Task" button or press Enter
   - Task appears in the list

2. **Mark as Complete:**
   - Click the checkbox next to a task
   - Completed tasks show strikethrough and gray color
   - Click again to mark incomplete

3. **Edit a Task:**
   - Click "Edit" button on a task
   - Input field appears with current text
   - Change text and click "Save" or press Enter to save
   - Click "Cancel" to discard changes

4. **Delete a Task:**
   - Click "Delete" button on a task
   - Task is removed immediately

5. **Filter Tasks:**
   - Click "All" to see all tasks
   - Click "Active" to see only incomplete tasks
   - Click "Completed" to see only completed tasks

## Technology Stack

- **Frontend:** React 19
- **Build Tool:** Vite
- **Language:** JavaScript (ES6+)
- **State Management:** React hooks (useState, useEffect)
- **Data Persistence:** Browser LocalStorage API
- **Styling:** Plain CSS with Flexbox
- **Code Quality:** ESLint, Prettier

## State Management

The app uses only React's built-in hooks:
- **useState:** For managing tasks, filter, and editingId in App.jsx; inputValue in TaskInput.jsx
- **useEffect:** 
  - Load tasks from localStorage on app mount
  - Save tasks to localStorage whenever tasks change
  
All task data lives in App.jsx as the single source of truth.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## Known Limitations (v1.0)

- No backend/API integration (all data stored locally)
- No user authentication
- No task due dates or priorities
- No undo/redo functionality
- No external routing

## Author & Date

**Author:** [Your Name]  
**Date:** January 2026  
**Course:** React Final Project

---

*Built with React 19 and Vite*
```

**Guidance:** Customize with your name, details, and any additional sections you want.

#### 7.5 Final Manual Testing Checklist
Test all features in a clean browser session:

**Full Feature Test:**
- [ ] Add 5 tasks
- [ ] Toggle 2 of them to completed (should show strikethrough)
- [ ] Edit 1 task
- [ ] Delete 1 task
- [ ] Switch between All/Active/Completed filters
- [ ] Verify active counter updates
- [ ] Refresh page → all data persists
- [ ] Empty input field → Add button is disabled
- [ ] Enter key works in input field
- [ ] Enter key works in edit mode
- [ ] Cancel button works in edit mode

**Browser Testing:**
- [ ] Test on Chrome
- [ ] Test on Firefox (if available)
- [ ] Test on Safari (if available)
- [ ] Test responsive design (mobile 320px, tablet 768px, desktop 1024px+)

**Accessibility Check:**
- [ ] All buttons have visible focus states (Tab key)
- [ ] Can navigate with keyboard (Tab, Enter, Escape)
- [ ] Color contrast is readable
- [ ] Completed tasks clearly marked (strikethrough + color)

**Quality Check:**
- [ ] No console errors or warnings
- [ ] No ESLint violations
- [ ] Code is formatted consistently
- [ ] All components are used
- [ ] No unused imports or variables

#### 7.6 Final Code Review
- [ ] App.jsx:
  - Has `useState` for tasks, filter, editingId
  - Has two `useEffect` (load + save)
  - All handlers are defined
  - All components are imported and rendered
- [ ] All component files exist and are properly structured
- [ ] No external routing libraries used
- [ ] No Context API or Redux
- [ ] No `useReducer`, `useCallback`, `useMemo`
- [ ] All CSS is in CSS files (not inline or styled-components)

#### 7.7 Git Commit (optional but recommended)
- [ ] Run: `git add .`
- [ ] Run: `git commit -m "Complete Task Manager v1.0 - All features working, localStorage persisting, README added"`
- [ ] Check: `git log` shows your commit

### How to Verify Phase 7 Completion

**Empty State Test:**
1. ✅ Delete all tasks
2. ✅ Message "No tasks to show" appears
3. ✅ Add a task → message disappears

**Visual Polish Check:**
1. ✅ Completed tasks have strikethrough
2. ✅ Completed tasks are grayed out (color: #999, opacity 0.6)
3. ✅ All buttons have focus states (try tabbing)
4. ✅ Layout is responsive (test at 320px, 768px, 1024px widths)
5. ✅ No glitchy or broken UI

**Console & Code Quality Check:**
1. ✅ Run: `npm run dev`
2. ✅ Open DevTools Console (F12)
3. ✅ Verify:
   - [ ] Zero ESLint warnings
   - [ ] Zero runtime errors
   - [ ] Zero React warnings
4. ✅ Code is readable and well-organized

**README Check:**
1. ✅ `/README.md` exists in project root
2. ✅ Contains all required sections:
   - Description
   - Installation Instructions
   - Component List with Responsibilities
   - How to Use
3. ✅ Optional sections (recommended):
   - Technology Stack
   - State Management
   - Browser Support
4. ✅ README is clear and easy to follow

**Full Feature Test (One More Time):**
1. ✅ Add, edit, delete, toggle all work
2. ✅ Filters work correctly
3. ✅ Counter updates
4. ✅ Data persists after refresh
5. ✅ Empty state shows when appropriate
6. ✅ No bugs or errors

**Submission Ready Checklist:**
1. ✅ All features from PRD implemented
2. ✅ Zero console errors/warnings
3. ✅ Code quality is high (readable, organized, commented)
4. ✅ README.md is complete and professional
5. ✅ Responsive design works
6. ✅ LocalStorage persistence works
7. ✅ Manual testing all passed
8. ✅ No external libraries except React + Vite
9. ✅ Only useState/useEffect used (no useReducer, Context, Redux)
10. ✅ Project is ready for submission

---

## Summary: Quick Reference

### State Structure (Single Source of Truth in App.jsx)
```
tasks: [
  { id: "task-xxx", text: "...", completed: false },
  ...
]
filter: 'All' | 'Active' | 'Completed'
editingId: null | task-id
```

### Component Prop Flow
```
App (state owner)
  ↓
  ├→ Header
  ├→ TaskInput (localState: inputValue)
  ├→ FilterBar
  ├→ TaskCounter
  └→ TaskList
       └→ TaskItem (localState: editText)
```

### Key Handlers in App.jsx
- `addTask(text)` - Create task with .trim() validation
- `deleteTask(id)` - Remove task
- `toggleTask(id)` - Toggle completed status
- `editTask(id, newText)` - Update text with validation
- `handleFilterChange(filter)` - Update filter
- `startEdit(id)` / `cancelEdit()` - Edit mode

### Key Effects
- Load from localStorage on mount (empty dependency array)
- Save to localStorage when tasks change (dependency: [tasks])

### Key UX Features
- .trim() validation (no blank tasks)
- Empty state message
- Strikethrough for completed tasks
- Gray color for completed tasks
- Active filter highlighting
- Keyboard support (Enter, Escape)
- Focus states on buttons
- Responsive layout

---

**Ready to code!** Follow each phase in order, test thoroughly, and commit frequently. Good luck with your React course final project! 🚀
