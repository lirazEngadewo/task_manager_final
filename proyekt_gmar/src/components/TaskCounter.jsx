export default function TaskCounter({ activeCount }) {
  return (
    <div className="task-counter-container">
      <p className="task-counter-text">
        Active: <span className="task-counter-value">{activeCount}</span>
      </p>
    </div>
  )
}
