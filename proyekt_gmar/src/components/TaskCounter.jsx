export default function TaskCounter() {
  // Hardcoded active count for now - will be replaced with props in Phase 3
  const activeCount = 2

  return (
    <div className="task-counter-container">
      <p className="task-counter-text">
        Active: <span className="task-counter-value">{activeCount}</span>
      </p>
    </div>
  )
}
