export default function FilterBar() {
  // Hardcoded current filter for now - will be replaced with props in Phase 3
  const currentFilter = 'All'
  const filters = ['All', 'Active', 'Completed']

  return (
    <div className="filter-bar-container">
      {filters.map((filter) => (
        <button
          key={filter}
          className={`filter-button ${currentFilter === filter ? 'filter-button--active' : ''}`}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
