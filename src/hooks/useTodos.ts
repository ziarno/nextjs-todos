"use client";

import { useContext } from "react";
import { TodoContext } from "@/components/TodoContext";

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used within TodoProvider");
  return ctx;
}
