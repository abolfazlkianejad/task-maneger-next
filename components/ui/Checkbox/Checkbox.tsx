"use client";

import { useState } from "react";
import clsx from "clsx";

interface CustomCheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  error?: boolean;
  errorMessage?: string;
  isCompleted?: boolean;
  disabled?: boolean;
}

export default function CustomCheckbox({
  label,
  checked,
  onChange,
  error,
  errorMessage,
  isCompleted,
  disabled,
}: CustomCheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(checked ?? false);

  const handleChange = () => {
    if (disabled) return;
    const newValue = !internalChecked;
    setInternalChecked(newValue);
    onChange?.(newValue);
  };

  return (
    <div className="flex flex-col gap-1">
      <label
        className={clsx(
          "flex items-center cursor-pointer select-none transition-all rounded-md",
          disabled && "opacity-50 cursor-not-allowed",
          error && "text-red-500",
        )}
      >
        <input
          type="checkbox"
          checked={internalChecked}
          onChange={handleChange}
          disabled={disabled}
          className={clsx(
            `peer h-5 w-5 appearance-none rounded border border-gray-400 
             checked:border-transparent checked:bg-blue-500 
             dark:border-gray-600 dark:checked:bg-blue-600 
             transition-all duration-200 
             focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500`,
          )}
        />
        <svg
          className={clsx(
            "absolute ml-[2px] hidden h-4 w-4 text-white peer-checked:block",
          )}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={3}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>

        <span
          className={clsx(
            "ml-2 text-sm transition-all",
            isCompleted
              ? "text-gray-400 line-through"
              : "text-gray-900 dark:text-gray-200",
          )}
        >
          {label}
        </span>
      </label>

      {error && errorMessage && (
        <span className="text-red-500 text-xs ml-7">{errorMessage}</span>
      )}
    </div>
  );
}
