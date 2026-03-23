import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export default function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);

  const addTodo = (task: string) => {
    setTodos([...todos, task]);
  };

  return (
    <div className="bg-black-100 flex items-center justify-center min-h-screen">
      <div className="bg-black shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Todo App</h1>

        <TodoInput onAdd={addTodo} />
        <TodoList todos={todos} />
      </div>
    </div>
  );
}