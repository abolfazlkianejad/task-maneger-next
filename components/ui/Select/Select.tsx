"use client";

import { useState } from "react";
import clsx from "clsx";
import { CustomSelectProps, OptionType } from "./Select.types";
export default function Select({
  label,
  options,
  value,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);

  const selected = value ?? options[0];

  return (
    <div className="w-48 relative">
      <label className="text-sm mb-1 block dark:text-white">{label}</label>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg border bg-gray-100 dark:border-gray-600 dark:text-white dark:bg-gray-700"
      >
        <span>{selected.label}</span>

        <svg
          className={clsx("w-4 h-4 transition-transform", open && "rotate-180")}
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>

      {open && (
        <ul className="absolute mt-2 w-full bg-white dark:bg-gray-800 border rounded-lg shadow-lg dark:border-gray-600 overflow-hidden dark:text-white z-10">
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => {
                onChange(option); // ⬅ درست شد
                setOpen(false);
              }}
              className="px-3 py-2 cursor-pointer hover:bg-blue-500 hover:text-white transition"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
