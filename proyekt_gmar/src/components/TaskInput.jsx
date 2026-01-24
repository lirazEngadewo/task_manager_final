export default function TaskInput() {
  return (
    <div className="task-input-container">
      <input
        type="text"
        className="task-input-field"
        placeholder="Enter a task..."
      />
      <button className="task-input-button">Add Task</button>
    </div>
  )
}
