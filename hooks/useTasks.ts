import { useEffect, useState } from "react";
import type { Task, Priority } from "../types/task";

const STORAGE_KEY = "tasks";

export interface AddTaskInput {
  title: string;
  description?: string;
  dueDate: string;
  priority: Priority;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // load tasks
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    try {
      const parsed: Task[] = JSON.parse(stored);
      setTasks(parsed);
    } catch {
      setTasks([]);
    }
  }, []);

  // save tasks
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // add task
  function addTask(input: AddTaskInput) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      description: input.description?.trim() || undefined,
      dueDate: input.dueDate,
      priority: input.priority,
      completed: false,
      createdAt: new Date().toISOString(),
      order: tasks.length,
    };

    setTasks((prev) => [...prev, newTask]);
  }

  // edit task
  function editTask(id: string, updates: Partial<Task>) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    );
  }

  // delete task
  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  // toggle complete
  function toggleComplete(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }
  // reorder tasks (drag & drop inside column)
  function reorderTasks(priority: Priority, reordered: Task[]) {
    setTasks((prev) => {
      const other = prev.filter((t) => t.priority !== priority);
      return [...other, ...reordered];
    });
  }

  // change priority (drag between columns)
  function changePriority(id: string, newPriority: Priority) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, priority: newPriority } : task,
      ),
    );
  }

  return {
    tasks,
    addTask,
    editTask,
    deleteTask,
    toggleComplete,
    reorderTasks,
    changePriority,
  };
}
