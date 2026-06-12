// src/components/TaskSummary.tsx
import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

export const TaskSummary = () => {
  const { tasks } = useContext(TaskContext);

  // Derived state: calculate these on-the-fly
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="task-summary">
      <h3>Task Statistics</h3>
      <p>Total Tasks: {total}</p>
      <p>Completed: {completed}</p>
      <p>Pending: {pending}</p>
    </div>
  );
};