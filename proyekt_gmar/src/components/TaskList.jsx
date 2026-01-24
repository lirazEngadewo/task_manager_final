import TaskItem from './TaskItem'

export default function TaskList({
  tasks,
  filter,
  editingId,
  onDelete,
  onToggle,
  onStartEdit,
  onEdit,
  onCancelEdit
}) {
  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed
    if (filter === 'Completed') return task.completed
    return true // 'All'
  })

  return (
    <div className="task-list-container">
      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks to show</p>
        </div>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li key={task.id} className="task-list-item">
              <TaskItem
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                isEditing={editingId === task.id}
                onStartEdit={onStartEdit}
                onEdit={onEdit}
                onCancelEdit={onCancelEdit}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
