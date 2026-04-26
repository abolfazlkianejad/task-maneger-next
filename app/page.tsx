"use client";

import { useState, useEffect } from "react";

import TaskList from "../components/TaskList/TaskList";
import TaskModal from "../components/tasks/TaskModal";
import ConfirmModal from "../components/ui/ConfirmModal/ConfirmModal";

import CustomButton from "../components/ui/Button/Button";
import TaskFilters, { Filters } from "../components/tasks/TaskFilters";

import { useTasks } from "../hooks/useTasks";
import { Task, AddTaskInput } from "../types/task";

export default function TasksPage() {
  const {
    tasks,
    addTask,
    editTask,
    deleteTask,
    toggleComplete,
    reorderTasks,
    changePriority,
  } = useTasks();

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);

  // آخرین فیلتر اعمال‌شده
  const [activeFilters, setActiveFilters] = useState<Filters>({
    search: "",
    priority: "",
    status: "",
  });

  // نتیجه فیلتر
  const [filtered, setFiltered] = useState<Task[]>(tasks);

  // تابع فیلترکننده
  const applyFilters = (filters: Filters, baseTasks: Task[]) => {
    const { search, priority, status } = filters;

    // اگر همه خالی → همه تسک‌ها
    if (!search && !priority && !status) {
      return baseTasks;
    }

    let result = [...baseTasks];

    if (search) {
      result = result.filter((t) =>
        t.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (priority) {
      result = result.filter((t) => t.priority === priority);
    }

    if (status) {
      result = result.filter((t) =>
        status === "done" ? t.completed : !t.completed,
      );
    }

    return result;
  };

  // اعمال فیلتر از TaskFilters
  const handleApply = (filters: Filters) => {
    setActiveFilters(filters); // ذخیره آخرین فیلتر
    const result = applyFilters(filters, tasks);
    setFiltered(result);
  };

  // وقتی tasks تغییر کند (افزودن/حذف/ویرایش) فیلتر دوباره اعمال شود
  useEffect(() => {
    const result = applyFilters(activeFilters, tasks);
    setFiltered(result);
  }, [tasks, activeFilters]);

  // ===== Modal Logic =====

  const openAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleSubmit = (data: AddTaskInput) => {
    if (editingTask) editTask(editingTask.id, data);
    else addTask(data);
    closeModal();
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteTask(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="max-w-[1280px] w-full p-[20px] max-w-3xl" dir="rtl">
      <div className="mb-4 flex justify-end">
        <CustomButton onClick={openAddModal}>افزودن تسک جدید</CustomButton>
      </div>

      {/* فیلترها */}
      <TaskFilters onApply={handleApply} />

      {/* لیست تسک‌ها */}
      <TaskList
        tasks={filtered}
        onEdit={openEditModal}
        onDelete={(task) => setDeleteTarget(task)}
        onToggleComplete={toggleComplete}
        onReorder={reorderTasks}
        onPriorityChange={changePriority}
      />

      {/* مودال حذف */}
      <ConfirmModal
        open={!!deleteTarget}
        title="حذف تسک"
        message="آیا از حذف این تسک مطمئن هستید؟ این عملیات قابل بازگشت نیست."
        confirmText="بله، حذف شود"
        cancelText="انصراف"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* مودال افزودن/ویرایش */}
      <TaskModal
        open={isModalOpen}
        onClose={closeModal}
        task={editingTask}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
