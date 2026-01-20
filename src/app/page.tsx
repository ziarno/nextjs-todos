"use client";

import { useTodos } from "@/hooks/useTodos";
import AddTodoForm from "@/components/AddTodoForm";
import TodoList from "@/components/TodoList";

export default function Home() {
  const { todos, toggleTodo, removeTodo } = useTodos();

  return (
    <div className="mx-auto mt-16 max-w-lg px-4 font-sans">
      <h1 className="mb-4 text-3xl font-bold">Todos</h1>
      <AddTodoForm />
      <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
    </div>
  );
}
