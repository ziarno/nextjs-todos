"use client";

import { use } from "react";
import Link from "next/link";
import { useTodos } from "@/hooks/useTodos";

export default function TodoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { todos, updateTodo, toggleTodo } = useTodos();
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return (
      <div className="mx-auto mt-16 max-w-lg px-4 font-sans">
        <p className="text-gray-500">Todo not found.</p>
        <Link href="/" className="mt-4 inline-block text-blue-500 hover:text-blue-700">
          &larr; Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-16 max-w-lg px-4 font-sans">
      <Link href="/" className="mb-4 inline-block text-blue-500 hover:text-blue-700">
        &larr; Back to list
      </Link>

      <h1 className="mb-6 text-2xl font-bold">{todo.text}</h1>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
          <textarea
            value={todo.description}
            onChange={(e) => updateTodo(todo.id, { description: e.target.value })}
            placeholder="Add more details..."
            rows={4}
            className="w-full rounded border border-gray-300 px-3 py-2 text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Due date</label>
          <div className="flex items-center gap-3">
            <input
              type="date"
              value={todo.dueDate ?? ""}
              onChange={(e) => updateTodo(todo.id, { dueDate: e.target.value || null })}
              className="rounded border border-gray-300 px-3 py-2 text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {todo.dueDate && (
              <span className="text-sm text-gray-600">
                {new Date(todo.dueDate).toLocaleDateString("pl-PL")}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => toggleTodo(todo.id)}
            className="h-4 w-4"
            id="done-checkbox"
          />
          <label htmlFor="done-checkbox" className="text-sm font-medium text-gray-700">
            Mark as done
          </label>
        </div>
      </div>
    </div>
  );
}
