import Link from "next/link";
import { Todo } from "./types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onRemove }: TodoItemProps) {
  return (
    <li className="flex items-center gap-2 border-b border-gray-200 py-2">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="h-4 w-4"
      />
      <span className={`flex-1 ${todo.done ? "text-gray-400 line-through" : ""}`}>{todo.text}</span>
      <Link href={`/todo/${todo.id}`} className="text-sm text-blue-500 hover:text-blue-700">
        Details &rarr;
      </Link>
      <button
        onClick={() => onRemove(todo.id)}
        className="cursor-pointer text-sm text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </li>
  );
}
