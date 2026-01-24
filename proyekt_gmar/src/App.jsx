import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import FilterBar from './components/FilterBar'
import TaskCounter from './components/TaskCounter'
import TaskList from './components/TaskList'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem('taskManagerAppTasks')
      if (!stored) return []
      const parsed = JSON.parse(stored)
      return Array.isArray(parsed) ? parsed : []
    } catch (error) {
      console.error('Failed to load tasks:', error)
      return []
    }
  })

  const [filter, setFilter] = useState('All')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem('taskManagerAppTasks', JSON.stringify(tasks))
  }, [tasks])

  const activeCount = tasks.filter(task => !task.completed).length

  // --- שלב 1: הוספת הלוגיקה של הניקוי ---
  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed))
  }

  const addTask = (text) => {
    const trimmedText = text.trim()
    if (!trimmedText) return
    const newId = `task-${Date.now()}-${Math.random()}`
    const newTask = { id: newId, text: trimmedText, completed: false }
    setTasks((prev) => [newTask, ...prev])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
  }

  const startEdit = (id) => {
    setEditingId(id)
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  const editTask = (id, newText) => {
    const trimmedText = newText.trim()
    if (!trimmedText) return
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, text: trimmedText } : task
      )
    )
    setEditingId(null)
  }

  return (
    <div className="app-container">
      <Header />
      <TaskInput onAddTask={addTask} />
      <FilterBar currentFilter={filter} onFilterChange={handleFilterChange} />
      <TaskCounter activeCount={activeCount} />
      <TaskList 
        tasks={tasks} 
        filter={filter} 
        editingId={editingId} 
        onDelete={deleteTask} 
        onToggle={toggleTask} 
        onStartEdit={startEdit} 
        onCancelEdit={cancelEdit} 
        onEdit={editTask} 
      />

      {/* Clear Completed Button - appears at bottom only if completed tasks exist */}
      {tasks.some(task => task.completed) && (
        <div className="clear-completed-container">
          <button onClick={clearCompleted} className="clear-completed-button">
            Clear Completed
          </button>
        </div>
      )}
    </div>
  )
}

export default App
