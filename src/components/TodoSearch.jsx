import { useRef } from 'react';

function TodoSearch({
  value,
  onChange,
  isSearching,
  history = [],
  onSelectHistory,
  onClearHistory,
}) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onChange('');
  };

  return (
    <div>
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

      {history.length > 0 && (
        <div className="search-history">
          <span className="search-history-title">Недавние:</span>
          {history.map((item) => (
            <button
              key={item}
              type="button"
              className="history-tag"
              onClick={() => onSelectHistory(item)}
            >
              {item}
            </button>
          ))}
          <button type="button" onClick={onClearHistory}>
            Очистить историю
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoSearch;
