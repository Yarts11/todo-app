import { useState } from 'react';
import { validateTodoTitle } from '../utils/todoValidation';

function renderHighlighted(text, query) {
  if (!query) return text;

  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text;

  const before = text.slice(0, index);
  const match = text.slice(index, index + query.length);
  const after = text.slice(index + query.length);

  return (
    <>
      {before}
      <mark>{match}</mark>
      {after}
    </>
  );
}

function TodoItem({ todo, query, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [editError, setEditError] = useState('');

  const startEdit = () => {
    setDraft(todo.text);
    setEditError('');
    setIsEditing(true);
  };

  const saveEdit = () => {
    const err = validateTodoTitle(draft);
    if (err) {
      setEditError(err);
      return;
    }
    onEdit(todo.id, draft.trim());
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEdit();
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
        <div className="todo-edit">
          <input
            className={`todo-edit-input${editError ? ' is-invalid' : ''}`}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setEditError('');
            }}
            onKeyDown={handleKeyDown}
            aria-label="Редактирование задачи"
            aria-invalid={Boolean(editError)}
            autoFocus
          />
          {editError && (
            <p className="form-error" role="alert">{editError}</p>
          )}
        </div>
      ) : (
        <span onDoubleClick={startEdit}>{renderHighlighted(todo.text, query)}</span>
      )}
      <button onClick={() => onDelete(todo.id)}>Удалить</button>
    </li>
  );
}

export default TodoItem;
