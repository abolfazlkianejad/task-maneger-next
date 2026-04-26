"use client";

import { useState } from "react";
import { Task } from "../../types/task";
import Checkbox from "../ui/Checkbox/Checkbox";
import Badge from "../ui/Badge/Badge";
import clsx from "clsx";

import {
  PencilIcon,
  TrashIcon,
  ChevronDownIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Tooltip from "../ui/ConfirmModal/Tooltip/Tooltip";

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (task: Task) => void;
  onEdit?: (task: Task) => void;
  isOverlay?: boolean;
}
const priorityLabels = {
  High: "بالا",
  Medium: "متوسط",
  Low: "پایین",
} as const;

export function TaskItem({
  task,
  onToggleComplete,
  onDelete,
  onEdit,
  isOverlay = false,
}: TaskItemProps) {
  const [showDescription, setShowDescription] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: task.id,
      disabled: isOverlay,
    });

  const style = { transform: CSS.Transform.toString(transform), transition };
  const isDisabled = task.completed;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      dir="ltr"
      className={clsx(
        "w-full flex flex-col p-4 rounded-[10px] border bg-[var(--card-task)]",
        "border-gray-200 dark:border-zinc-700 shadow-sm rtl select-none",
        isDisabled && "opacity-50",
        isOverlay && "cursor-grabbing",
      )}
    >
      {/* ROW 1 */}
      <div className="flex flex-row-reverse items-center justify-between">
        {/* TITLE + CHECKBOX */}
        <div className="flex flex-row-reverse items-center gap-3">
          {/* CHECKBOX */}
          <Tooltip label="تکمیل کار">
            <Checkbox
              label=""
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
            />
          </Tooltip>

          <span
            className={clsx(
              "font-medium text-sm text-gray-800 dark:text-gray-200 text-right",
              isDisabled && "line-through text-gray-400",
            )}
          >
            {task.title}
          </span>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-row-reverse items-center gap-3 text-sm">
          <Badge
            label={priorityLabels[task.priority]}
            variant={task.priority}
          />
          <span className="text-gray-500 dark:text-gray-400 text-xs">
            {formatDate(task.dueDate)}
          </span>

          {/* ACTION BUTTONS */}
          <div
            className="flex flex-row-reverse items-center gap-0 text-sm"
            onPointerDown={(e) => e.stopPropagation()}
          >
            {/* DELETE */}
            <Tooltip label="حذف">
              <button
                onClick={() => !isDisabled && onDelete(task)}
                disabled={isDisabled}
                className={clsx(
                  "w-9 h-9 flex items-center justify-center transition rounded-full",
                  isDisabled
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-600 dark:text-gray-300 hover:text-red-500",
                )}
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </Tooltip>

            {/* EDIT */}
            <Tooltip label="ویرایش">
              <button
                onClick={() => !isDisabled && onEdit?.(task)}
                disabled={isDisabled}
                className={clsx(
                  "w-9 h-9 flex items-center justify-center transition rounded-full",
                  isDisabled
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-600 dark:text-gray-300 hover:text-green-500",
                )}
              >
                <PencilIcon className="w-5 h-5" />
              </button>
            </Tooltip>

            {/* DESCRIPTION */}
            <Tooltip label="نمایش توضیحات">
              <button
                onClick={() => !isDisabled && setShowDescription((p) => !p)}
                disabled={isDisabled}
                className={clsx(
                  "w-9 h-9 flex items-center justify-center transition rounded-full",
                  isDisabled
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white",
                )}
              >
                <ChevronDownIcon
                  className={clsx(
                    "w-5 h-5 transform transition-transform",
                    showDescription && !isDisabled && "rotate-180",
                  )}
                />
              </button>
            </Tooltip>
          </div>

          {/* DRAG HANDLE */}
          <Tooltip label="جابه‌جایی">
            <div
              onPointerDown={(e) => e.stopPropagation()}
              {...listeners}
              className="cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-gray-600"
            >
              <Bars3Icon className="w-5 h-5" />
            </div>
          </Tooltip>
        </div>
      </div>

      {/* DESCRIPTION */}
      {showDescription && !isDisabled && task.description && (
        <div className="mt-4 pr-10">
          <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {task.description}
          </p>
        </div>
      )}
    </div>
  );
}

/* Helpers */
function formatDate(date: string) {
  return new Date(date).toLocaleDateString("fa-IR");
}

function formatTime(date: string) {
  return new Date(date).toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
