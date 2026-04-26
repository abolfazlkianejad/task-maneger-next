"use client";

import {
  DndContext,
  closestCorners,
  DragOverlay,
  useDroppable,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import { useState } from "react";

import { TaskItem } from "../tasks/TaskItem";
import { Task, Priority } from "../../types/task";
const PRIORITY_SECTIONS = [
  { id: "High" as Priority, title: "بالا", bg: "bg-[var(--sc-high)]" },
  { id: "Medium" as Priority, title: "متوسط", bg: "bg-[var(--sc-medium)]" },
  { id: "Low" as Priority, title: "کم", bg: "bg-[var(--sc-low)]" },
] as const;

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDelete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onReorder: (priority: Priority, reordered: Task[]) => void;
  onPriorityChange: (id: string, newPriority: Priority) => void;
}

export default function TaskList({
  tasks,
  onToggleComplete,
  onDelete,
  onEdit,
  onReorder,
  onPriorityChange,
}: TaskListProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  function handleDragStart(event: any) {
    const task = tasks.find((t) => t.id === event.active.id);
    if (task) setActiveTask(task);
  }

  function handleDragEnd(event: any) {
    const { active, over } = event;

    setActiveTask(null);

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const activeTask = tasks.find((t) => t.id === activeId);
    if (!activeTask) return;

    const overTask = tasks.find((t) => t.id === overId);

    const overPriority = overTask ? overTask.priority : (overId as Priority);

    const activePriority = activeTask.priority;

    if (activePriority === overPriority) {
      const section = tasks.filter((t) => t.priority === activePriority);

      const oldIndex = section.findIndex((t) => t.id === activeId);
      const newIndex = overTask
        ? section.findIndex((t) => t.id === overId)
        : section.length;

      const reordered = arrayMove(section, oldIndex, newIndex);

      onReorder(activePriority, reordered);
    } else {
      onPriorityChange(activeId, overPriority);
    }
  }

  return (
    <div className="space-y-5 w-full mt-[20px]" dir="rtl">
      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {PRIORITY_SECTIONS.map((section) => {
          const sectionTasks = tasks.filter((t) => t.priority === section.id);

          return (
            <Column
              key={section.id}
              id={section.id}
              title={section.title}
              bg={section.bg}
              tasks={sectionTasks}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          );
        })}

        <DragOverlay>
          {activeTask ? (
            <TaskItem
              task={activeTask}
              onToggleComplete={() => {}}
              onDelete={() => {}}
              onEdit={() => {}}
              isOverlay
            />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

function Column({
  id,
  title,
  bg,
  tasks,
  onToggleComplete,
  onDelete,
  onEdit,
}: any) {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div ref={setNodeRef} className={`${bg} p-5 rounded-[15px]`}>
      <h2 className="text-center text-xl font-bold mb-9">{title}</h2>

      <SortableContext
        items={tasks.map((t: Task) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4 min-h-[150px]">
          {tasks.map((task: Task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
