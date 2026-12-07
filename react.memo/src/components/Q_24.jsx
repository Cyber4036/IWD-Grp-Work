import { useState, useCallback, memo } from 'react';

const TodoList = memo(function TodoList({ todos, onToggle }) {
  console.log('TodoList rendered');
  return (
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          onClick={() => onToggle(todo.id)}
          style={{
            textDecoration: todo.done ? 'line-through' : 'none',
            cursor: 'pointer',
          }}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
});

export default function TodoApp() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }]);
    setText('');
  };

  // useCallback keeps onToggle reference identical while typing in the input
  const handleToggle = useCallback((id) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  return (
    <div>
      <form className="row" onSubmit={handleAdd}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a todo..."
        />
        <button type="submit">Add</button>
      </form>
      <TodoList todos={todos} onToggle={handleToggle} />
    </div>
  );
}