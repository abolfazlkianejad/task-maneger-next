/**
 * Task priority levels
 */
export const PRIORITIES = ["Low", "Medium", "High"] as const;

export type Priority = (typeof PRIORITIES)[number];

/**
 * Task entity used across the application
 */
export interface Task {
  /** Unique identifier */
  id: string;

  /** Task title */
  title: string;

  /** Optional detailed description */
  description?: string;

  /** Due date-time (ISO format) */
  dueDate: string;

  /** Task priority level */
  priority: Priority;

  /** Completion status */
  completed: boolean;

  /** Creation timestamp (ISO string) */
  createdAt: string;

  /** Order index used for drag & drop sorting */
  order?: number;
}
export type AddTaskInput = {
  title: string;
  description?: string;
  dueDate: string;
  priority: Priority;
};
