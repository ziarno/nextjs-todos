"use client";

import { ReactNode } from "react";
import { TodoProvider } from "./TodoContext";

export default function Providers({ children }: { children: ReactNode }) {
  return <TodoProvider>{children}</TodoProvider>;
}
