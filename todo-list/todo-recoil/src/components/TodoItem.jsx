export default function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <li className="todo-item">
      <button
        type="button"
        className="todo-text"
        onClick={onToggle}
        aria-pressed={todo.completed}
        title="Marcar como concluída/pendente"
      >
        {todo.text}
      </button>

      <button
        type="button"
        className="todo-remove"
        onClick={onRemove}
        title="Remover"
      >
        ❌
      </button>
    </li>
  );
}

