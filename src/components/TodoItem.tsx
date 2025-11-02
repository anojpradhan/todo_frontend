import React from "react";
import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import { useTodos, type Todo } from "../context/TodoContext";

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useTodos();

  return (
    <div className="flex justify-between items-center bg-white shadow-md p-3 rounded-xl mb-3 transition hover:shadow-lg">
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.completed ? (
          <CheckCircle2 className="text-green-500" />
        ) : (
          <Circle className="text-gray-400" />
        )}
        <span
          className={`text-lg ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
      </div>
      <button onClick={() => deleteTodo(todo.id)}>
        <Trash2 className="text-red-500 hover:text-red-700" />
      </button>
    </div>
  );
};

export default TodoItem;
