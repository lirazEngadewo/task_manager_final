import { useState } from 'react'

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  isEditing,
  onStartEdit,
  onEdit,
  onCancelEdit
}) {
  const [editText, setEditText] = useState(task.text)

  const handleStartEdit = () => {
    setEditText(task.text)
    onStartEdit(task.id)
  }

  const handleSave = () => {
    onEdit(task.id, editText)
  }

  const handleCancel = () => {
    setEditText(task.text)
    onCancelEdit()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    }
  }

  // NORMAL MODE: Display checkbox, text, edit/delete buttons
  if (!isEditing) {
    return (
      <div className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
        <input
          type="checkbox"
          className="task-item-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-item-text">{task.text}</span>
        <div className="task-item-actions">
          <button
            className="task-item-button task-item-button--edit"
            onClick={handleStartEdit}
          >
            Edit
          </button>
          <button
            className="task-item-button task-item-button--delete"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    )
  }

  // EDIT MODE: Display input field, save/cancel buttons
  return (
    <div className="task-item task-item--editing">
      <input
        type="text"
        className="task-item-edit-input"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
      <div className="task-item-actions">
        <button
          className="task-item-button task-item-button--save"
          onClick={handleSave}
        >
          Save
        </button>
        <button
          className="task-item-button task-item-button--cancel"
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
