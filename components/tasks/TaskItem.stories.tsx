import type { Meta, StoryObj } from "@storybook/react";
import { TaskItem } from "./TaskItem";
import { Task } from "../../types/task";

const meta: Meta<typeof TaskItem> = {
  title: "Tasks/TaskItem",
  component: TaskItem,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof TaskItem>;

const baseTask: Task = {
  id: "1",
  title: "Design dashboard UI",
  description: "Create the main analytics dashboard layout",
  priority: "High",
  dueDate: "2026-04-22T12:00",
  completed: false,
  createdAt: new Date().toISOString(),
  order: 0,
};

export const Default: Story = {
  args: {
    task: baseTask,
    onToggle: (id: string) => console.log("toggle", id),
    onDelete: (id: string) => console.log("delete", id),
  },
};

export const Completed: Story = {
  args: {
    task: {
      ...baseTask,
      completed: true,
    },
    onToggle: (id: string) => console.log("toggle", id),
    onDelete: (id: string) => console.log("delete", id),
  },
};

export const WithoutDescription: Story = {
  args: {
    task: {
      ...baseTask,
      description: undefined,
    },
    onToggle: (id: string) => console.log("toggle", id),
    onDelete: (id: string) => console.log("delete", id),
  },
};

export const MediumPriority: Story = {
  args: {
    task: {
      ...baseTask,
      priority: "Medium",
    },
    onToggle: (id: string) => console.log("toggle", id),
    onDelete: (id: string) => console.log("delete", id),
  },
};

export const LowPriority: Story = {
  args: {
    task: {
      ...baseTask,
      priority: "Low",
    },
    onToggle: (id: string) => console.log("toggle", id),
    onDelete: (id: string) => console.log("delete", id),
  },
};
