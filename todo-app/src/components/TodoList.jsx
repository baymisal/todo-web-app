import { AnimatePresence } from "framer-motion";
import { useTodos } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos } = useTodos();

  if (todos.length === 0) {
    return <p className="empty">No tasks yet 👀</p>;
  }

  return (
    <div className="todo-list">
      <AnimatePresence>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </div>
  );
}
