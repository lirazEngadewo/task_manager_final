export default function FilterBar({ currentFilter, onFilterChange }) {
  const filters = ['All', 'Active', 'Completed']

  return (
    <div className="filter-bar-container">
      {filters.map((filter) => (
        <button
          key={filter}
          className={`filter-button ${currentFilter === filter ? 'filter-button--active' : ''}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
