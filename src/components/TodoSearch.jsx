import { useRef } from 'react';

function TodoSearch({ value, onChange, isSearching }) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onChange('');
  };

  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input
          ref={inputRef}
          className="todo-search-input"
          type="search"
          aria-label="Поиск по задачам"
          placeholder="Поиск задач..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        {isSearching && (
          <span className="search-status" aria-live="polite">Поиск...</span>
        )}
      </div>
      {value !== '' && (
        <button type="button" onClick={handleClear}>
          Очистить
        </button>
      )}
    </div>
  );
}

export default TodoSearch;
