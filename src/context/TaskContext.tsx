// src/context/TaskContext.tsx
import { createContext } from 'react';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export interface TaskContextType {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

// Default value (will be overridden by the Provider)
export const TaskContext = createContext<TaskContextType>({
  tasks: [],
  addTask: () => {},
  toggleTask: () => {},
  deleteTask: () => {},
});