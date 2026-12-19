const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(/* загрузка из localStorage */);
  // Здесь же useEffect и функции addTodo, toggleTodo, deleteTodo
  const value = { todos, addTodo, toggleTodo, deleteTodo };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
}

export const useTodos = () => useContext(TodoContext);
