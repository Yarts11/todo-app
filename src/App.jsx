import { useState, useEffect, useMemo } from 'react';
import TodoForm from './components/TodoForm';
import TodoSearch from './components/TodoSearch';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';
import { useDebounce } from './hooks/useDebounce';
import { searchTodos } from './api/todosApi';
import './App.css';
const HISTORY_KEY = 'todo-search-history';
const HISTORY_LIMIT = 5;

function loadHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(parsed) ? parsed.slice(0, HISTORY_LIMIT) : [];
  } catch {
    return [];
  }
}

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('all');

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [history, setHistory] = useState(loadHistory);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);
  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);


  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);

  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults(null);
      setIsSearching(false);
      setSearchError('');
      return undefined;
    }

    const controller = new AbortController();
    setIsSearching(true);
    setSearchError('');

    searchTodos(debouncedQuery, { signal: controller.signal })
      .then((matched) => {
        setSearchResults(matched);
        setIsSearching(false);
        setHistory((prev) =>
          [
            debouncedQuery,
            ...prev.filter((h) => h.toLowerCase() !== debouncedQuery.toLowerCase()),
          ].slice(0, HISTORY_LIMIT)
        );

      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setSearchError(err.message || 'Не удалось выполнить поиск задач');
        setIsSearching(false);
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  const isSearchActive = Boolean(trimmedQuery) && Boolean(debouncedQuery);

  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive || searchResults === null) return todos;
    const todosById = new Map(todos.map((todo) => [todo.id, todo]));
    return searchResults.map((item) => todosById.get(item.id)).filter(Boolean);
  }, [isSearchActive, searchResults, todos]);

  const filteredTodos = visibleBaseTodos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const addTodo = (text) => setTodos([...todos, { id: Date.now(), text, completed: false }]);
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));
  const editTodo = (id, text) => setTodos(todos.map(t => t.id === id ? { ...t, text } : t));

  return (
    <div>
      <TodoForm onAdd={addTodo} />
      <TodoSearch
        value={searchQuery}
        onChange={setSearchQuery}
        isSearching={isSearching}
        history={history}
        onSelectHistory={setSearchQuery}
        onClearHistory={() => setHistory([])}
        
      />
      {isSearchActive && !isSearching && !searchError && (
        <p className="search-count">
          Найдено: {visibleBaseTodos.length} из {todos.length}
        </p>
      )}

      <TodoFilters filter={filter} onFilterChange={setFilter} />
      <TodoList
        todos={filteredTodos}
        filter={filter}
        totalCount={todos.length}
        isSearchActive={isSearchActive}
        searchError={searchError}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        query={isSearchActive ? trimmedQuery : ''}
      />
    </div>
  );
}

export default App;
