import { useRecoilState, useRecoilValue } from "recoil";
import { todoState } from "../state/todoState";
import { filteredTodoList } from "../selectors/todoSelectors";
import TodoItem from "./TodoItem";

function TodoList() {
  const [todos, setTodos] = useRecoilState(todoState);
  const filteredTodos = useRecoilValue(filteredTodoList);

  const toggleTodo = (id) => {
    setTodos((old) =>
      old.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (id) => {
    setTodos((old) => old.filter((todo) => todo.id !== id));
  };

  return (
    <ul className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => toggleTodo(todo.id)}
          onRemove={() => removeTodo(todo.id)}
        />
      ))}
    </ul>
  );
}

export default TodoList;

