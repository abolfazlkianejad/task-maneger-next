"use client";

import clsx from "clsx";
import { CustomTextAreaProps } from "./TextArea.types";

export default function TextArea({
  label,
  required = false,
  error,
  errorMessage,
  rows = 4,
  className,
  ...props
}: CustomTextAreaProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {/* Label */}
      <label className="text-sm text-gray-700 dark:text-gray-200">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Textarea */}
      <textarea
        {...props}
        rows={rows}
        className={clsx(
          `
          w-full px-3 py-2 text-xs rounded-lg
          bg-gray-100 dark:bg-gray-800
          border border-gray-300 dark:border-gray-600
          text-gray-800 dark:text-gray-100
          placeholder-gray-400 dark:placeholder-gray-450
          outline-none
          transition-all
          resize-none

          focus:border-blue-500 dark:focus:border-blue-400
          focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-600

          hover:border-gray-400 dark:hover:border-gray-500
        `,
          error &&
            "border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500",
          className,
        )}
      />

      {/* Error Message */}
      {error && errorMessage && (
        <span className="text-red-500 text-xs">{errorMessage}</span>
      )}
    </div>
  );
}
