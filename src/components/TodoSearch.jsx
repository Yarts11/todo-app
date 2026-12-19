function TodoSearch({ value, onChange, isSearching }) {
  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input
          className="todo-search-input"
          type="search"
          aria-label="Поиск по задачам"
          placeholder="Поиск задач..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {isSearching && (
          <span className="search-status" aria-live="polite">Поиск...</span>
        )}
      </div>
      {value !== '' && (
        <button type="button" onClick={() => onChange('')}>
          Очистить
        </button>
      )}
    </div>
  );
}

export default TodoSearch;
