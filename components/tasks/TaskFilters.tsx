"use client";

import { useState } from "react";
import Input from "../ui/Input/Input";
import Button from "../ui/Button/Button";
import Select from "../ui/Select/Select";
import {
  MagnifyingGlassIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import Tooltip from "../ui/ConfirmModal/Tooltip/Tooltip";

export interface Filters {
  search: string;
  priority: string;
  status: string;
}

interface TaskFiltersProps {
  onApply: (filters: Filters) => void;
}

const priorityOptions = [
  { label: "همه", value: "All" },
  { label: "زیاد", value: "High" },
  { label: "متوسط", value: "Medium" },
  { label: "کم", value: "Low" },
];

const statusOptions = [
  { label: "همه", value: "" },
  { label: "انجام شده", value: "done" },
  { label: "انجام نشده", value: "not_done" },
];

export default function TaskFilters({ onApply }: TaskFiltersProps) {
  const [search, setSearch] = useState("");

  const [priority, setPriority] = useState(priorityOptions[0]);
  const [status, setStatus] = useState(statusOptions[0]);

  const apply = () => {
    onApply({
      search,
      priority: priority.value,
      status: status.value,
    });
  };

  const resetAll = () => {
    setSearch("");
    setPriority(priorityOptions[0]);
    setStatus(statusOptions[0]);

    onApply({
      search: "",
      priority: "",
      status: "",
    });
  };

  return (
    <div
      className="w-full border dark:border-gray-700 rounded-[15px] p-4"
      dir="rtl"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="w-full">
          <Input
            label={""}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو بر اساس عنوان"
          />
        </div>
        <div className="flex gap-2">
          <Select
            label="اولویت"
            options={priorityOptions}
            value={priority}
            onChange={setPriority}
          />

          <Select
            label="وضعیت"
            options={statusOptions}
            value={status}
            onChange={setStatus}
          />
        </div>

        <div className="flex gap-2">
          <Tooltip label="جستجو">
            <Button
              sizeStyle="sm"
              onClick={apply}
              className="flex items-center gap-2"
            >
              <MagnifyingGlassIcon className="w-5 h-5" />
            </Button>
          </Tooltip>
          <Tooltip label="ریست">
            <Button
              sizeStyle="sm"
              variantStyle="primary"
              onClick={resetAll}
              className="flex items-center gap-2"
            >
              <ArrowPathIcon className="w-5 h-5" />
            </Button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
