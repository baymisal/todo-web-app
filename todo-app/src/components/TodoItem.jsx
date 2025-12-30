import { motion } from "framer-motion";
import { FiTrash } from "react-icons/fi";
import { useTodos } from "../context/TodoContext";

export default function TodoItem({ todo }) {
  const { deleteTodo, toggleTodo } = useTodos();

  return (
    <motion.div
      className={`todo-item ${todo.completed ? "done" : ""}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <label className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span>{todo.text}</span>
      </label>

      <button onClick={() => deleteTodo(todo.id)}>
        <FiTrash />
      </button>
    </motion.div>
  );
}
