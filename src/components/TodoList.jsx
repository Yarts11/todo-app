import TodoItem from './TodoItem';

const EMPTY_MESSAGES = {
  all: 'Задач пока нет',
  active: 'Активных задач нет',
  completed: 'Выполненных задач нет',
};

function TodoList({
  todos,
  filter,
  totalCount,
  isSearchActive,
  searchError,
  query,
  onToggle,
  onDelete,
  onEdit,
}) {

  if (searchError) {
    return <p className="empty-state error-state" role="alert">{searchError}</p>;
  }

  if (todos.length === 0) {
    if (isSearchActive) {
      return <p className="empty-state">По вашему запросу задачи не найдены</p>;
    }
    const message = totalCount === 0
      ? EMPTY_MESSAGES.all
      : (EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.all);
    return <p className="empty-state">{message}</p>;
  }

  return (
    <ul>
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          query={query}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />

      ))}
    </ul>
  );
}

export default TodoList;
