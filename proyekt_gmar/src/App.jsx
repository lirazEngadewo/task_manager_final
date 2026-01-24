import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import FilterBar from './components/FilterBar'
import TaskCounter from './components/TaskCounter'
import TaskList from './components/TaskList'

function App() {
  // Initialize state - single source of truth for the app
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [editingId, setEditingId] = useState(null)

  // Load tasks from localStorage on mount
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

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('taskManagerAppTasks', JSON.stringify(tasks))
  }, [tasks]) // Dependency array = runs whenever tasks change

  // Calculate active task count
  const activeCount = tasks.filter(task => !task.completed).length

  // Handler: Add a new task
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
    setTasks((prev) => [newTask, ...prev])
  }

  // Handler: Delete a task by ID
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Handler: Toggle task completion status
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Handler: Change filter
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
  }

  // Handler: Start editing a task
  const startEdit = (id) => {
    setEditingId(id)
  }

  // Handler: Cancel editing a task
  const cancelEdit = () => {
    setEditingId(null)
  }

  // Handler: Save edited task
  const editTask = (id, newText) => {
    // 1. Trim the text
    const trimmedText = newText.trim()

    // 2. Validate (do nothing if empty)
    if (!trimmedText) return

    // 3. Update task with new text
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, text: trimmedText } : task
      )
    )

    // 4. Exit edit mode
    setEditingId(null)
  }

  return (
    <div className="app-container">
      <Header />
      <TaskInput onAddTask={addTask} />
      <FilterBar currentFilter={filter} onFilterChange={handleFilterChange} />
      <TaskCounter activeCount={activeCount} />
      <TaskList tasks={tasks} filter={filter} editingId={editingId} onDelete={deleteTask} onToggle={toggleTask} onStartEdit={startEdit} onCancelEdit={cancelEdit} onEdit={editTask} />
    </div>
  )
}

export default App
