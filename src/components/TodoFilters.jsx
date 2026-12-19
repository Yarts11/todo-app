function TodoFilters({ filter, onFilterChange }) {
  const filters = [
    { id: 'all', label: 'Все' },
    { id: 'active', label: 'Активные' },
    { id: 'completed', label: 'Выполненные' },
  ];

  return (
    <div className="todo-filters">
      {filters.map((f) => (
        <button
          key={f.id}
          onClick={() => onFilterChange(f.id)}
          className={filter === f.id ? 'active' : ''}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilters;
