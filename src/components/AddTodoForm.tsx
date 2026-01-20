import { useState } from "react";
import { useTodos } from "@/hooks/useTodos";

export default function AddTodoForm() {
  const { addTodo } = useTodos();
  const [input, setInput] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    addTodo(text);
    setInput("");
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 rounded border border-gray-300 px-3 py-2 text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded bg-blue-500 px-4 py-2 text-base text-white hover:bg-blue-600"
      >
        Add
      </button>
    </form>
  );
}
