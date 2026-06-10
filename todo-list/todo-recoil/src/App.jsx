import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Filter from "./components/Filter";

function App() {
  return (
    <div className="container">
      <h1>Todo List</h1>

      <TodoForm />
      <Filter />
      <TodoList />
    </div>
  );
}

export default App;