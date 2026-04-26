"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import "react-modern-calendar-datepicker/lib/DatePicker.css";

import Modal from "@/components/ui/Modal/Modal";
import Input from "@/components/ui/Input/Input";
import TextArea from "@/components/ui/TextArea/TextArea";
import Select from "@/components/ui/Select/Select";
import CustomButton from "@/components/ui/Button/Button";

import { Task, Priority } from "@/types/task";
import { AddTaskInput } from "@/hooks/useTasks";

type PriorityOption = {
  label: string;
  value: Priority;
};

const priorityOptions: PriorityOption[] = [
  { label: "کم", value: "Low" },
  { label: "متوسط", value: "Medium" },
  { label: "زیاد", value: "High" },
];

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  task?: Task | null;
  onSubmit: (data: AddTaskInput) => void;
}

type FormValues = {
  title: string;
  description?: string;
  dueDate: string;
  priority: PriorityOption;
};

export default function TaskModal({
  open,
  onClose,
  task,
  onSubmit,
}: TaskModalProps) {
  const isEdit = Boolean(task);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      description: "",
      dueDate: "",
      priority: priorityOptions[1],
    },
  });

  // ✅ sync فرم هنگام باز شدن مودال یا تغییر task
  useEffect(() => {
    if (!open) return;

    if (task) {
      const selectedPriority =
        priorityOptions.find((o) => o.value === task.priority) ??
        priorityOptions[1];

      reset({
        title: task.title,
        description: task.description ?? "",
        dueDate: task.dueDate,
        priority: selectedPriority,
      });
    } else {
      reset({
        title: "",
        description: "",
        dueDate: "",
        priority: priorityOptions[1],
      });
    }
  }, [task, open, reset]);

  const priority = watch("priority");

  const submitForm = (data: FormValues) => {
    onSubmit({
      title: data.title,
      description: data.description,
      dueDate: data.dueDate,
      priority: data.priority.value,
    });

    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="relative">
        {/* Title */}
        <h2 className="text-xl font-bold text-center mb-6 mt-2">
          {isEdit ? "ویرایش تسک" : "تسک جدید"}
        </h2>

        <form
          onSubmit={handleSubmit(submitForm)}
          className="flex flex-col gap-5"
        >
          {/* TITLE */}
          <Input
            label="عنوان"
            className="flex-col"
            placeholder="عنوان تسک"
            required
            {...register("title", { required: "عنوان الزامی است" })}
            errorMessage={errors.title?.message}
          />

          {/* DESCRIPTION */}
          <TextArea
            label="توضیحات"
            placeholder="توضیحات تسک"
            {...register("description")}
          />

          {/* DATE + PRIORITY IN ONE ROW */}
          <div className="flex flex-col md:flex-row gap-7">
            <div className="flex-1">
              <Input
                type="date"
                label="تاریخ انجام"
                required
                {...register("dueDate", { required: "تاریخ الزامی است" })}
                errorMessage={errors.dueDate?.message}
              />
            </div>

            <div className="flex-1">
              <Select
                label="اولویت"
                options={priorityOptions}
                value={priority}
                onChange={(option: any) =>
                  setValue("priority", option, { shouldValidate: true })
                }
              />
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col gap-3 mt-4 w-full">
            <CustomButton
              type="submit"
              variantStyle="primary"
              sizeStyle="lg"
              className="w-full"
            >
              {isEdit ? "ذخیره" : "افزودن"}
            </CustomButton>

            <CustomButton
              type="button"
              variantStyle="danger"
              sizeStyle="lg"
              onClick={onClose}
              className="w-full"
            >
              انصراف
            </CustomButton>
          </div>
        </form>
      </div>
    </Modal>
  );
}
