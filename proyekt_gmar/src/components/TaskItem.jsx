export default function TaskItem({ task }) {
  return (
    <div className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <input
        type="checkbox"
        className="task-item-checkbox"
        defaultChecked={task.completed}
      />
      <span className="task-item-text">{task.text}</span>
      <div className="task-item-actions">
        <button className="task-item-button task-item-button--edit">
          Edit
        </button>
        <button className="task-item-button task-item-button--delete">
          Delete
        </button>
      </div>
    </div>
  )
}
