import TaskItem from './TaskItem'

export default function TaskList() {
  // Hardcoded tasks for now - will be replaced with props in Phase 3
  const hardcodedTasks = [
    { id: 1, text: 'Buy groceries', completed: false },
    { id: 2, text: 'Complete report', completed: true },
    { id: 3, text: 'Call dentist', completed: false }
  ]

  return (
    <div className="task-list-container">
      <ul className="task-list">
        {hardcodedTasks.map((task) => (
          <li key={task.id} className="task-list-item">
            <TaskItem task={task} />
          </li>
        ))}
      </ul>
    </div>
  )
}
