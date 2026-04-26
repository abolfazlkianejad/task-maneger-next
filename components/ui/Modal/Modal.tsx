"use client";

import { ReactNode, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import CustomButton from "../Button/Button"; // مسیر دقیق خودت را قرار بده
import { PlusIcon } from "@heroicons/react/24/solid";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      dir="rtl"
    >
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-zinc-900
                   shadow-xl border border-gray-200 dark:border-zinc-700 p-6"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold dark:text-white">{title}</h2>

          <button
            onClick={onClose}
            className="absolute left-4 top-4 flex items-center justify-center
             w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 
             transition"
          >
            <PlusIcon className="w-6 h-6 rotate-45 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* BODY */}
        <div>{children}</div>
      </div>
    </div>
  );
}
