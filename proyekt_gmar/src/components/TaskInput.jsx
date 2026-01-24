import { useState } from 'react'

export default function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')

  const handleAddTask = () => {
    onAddTask(inputValue)
    setInputValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTask()
    }
  }

  return (
    <div className="task-input-container">
      <input
        type="text"
        className="task-input-field"
        placeholder="Enter a task..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        className="task-input-button"
        onClick={handleAddTask}
        disabled={inputValue.trim() === ''}
      >
        Add Task
      </button>
    </div>
  )
}
