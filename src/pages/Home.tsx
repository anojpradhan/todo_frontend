import React, { useState } from "react";
import { useTodos } from "../context/TodoContext";
import TodoItem from "../components/TodoItem";
import { Plus } from "lucide-react";

const Home: React.FC = () => {
  const [input, setInput] = useState("");
  const { todos, addTodo } = useTodos();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(input);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-blue-200 flex flex-col items-center py-10">
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-lg w-[90%] sm:w-[400px]">
        <h1 className="text-3xl font-bold text-black text-center mb-6">
          Task<span className="text-3xl font-bold text-red-500 text-center mb-6">ify</span>
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-3 rounded-xl outline-none text-gray-700"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition"
          >
            <Plus />
          </button>
        </form>

        <div>
          {todos.length === 0 ? (
            <p className="text-white text-center opacity-80">
              Not a single tasks
            </p>
          ) : (
            todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
