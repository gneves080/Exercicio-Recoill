import { selector } from "recoil";
import { todoState } from "../state/todoState";
import { filterState } from "../state/filterState";

export const filteredTodoList = selector({
  key: "filteredTodoList",
  get: ({ get }) => {
    const todos = get(todoState);
    const filter = get(filterState);


    if (filter === "completed") {
      return todos.filter((t) => t.completed);
    }

    if (filter === "pending") {
      return todos.filter((t) => !t.completed);
    }

    return todos;
  },
});