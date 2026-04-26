"use client";

import { ReactNode } from "react";

interface TooltipProps {
  label: string;
  children: ReactNode;
  position?: "top" | "bottom";
}

export default function Tooltip({
  label,
  children,
  position = "top",
}: TooltipProps) {
  return (
    <div className="relative group inline-flex">
      {/* CHILD */}
      <div className="inline-flex" onPointerDown={(e) => e.stopPropagation()}>
        {children}
      </div>

      {/* TOOLTIP */}
      <div
        className={`
          absolute
          ${position === "top" ? "bottom-full mb-2" : "top-full mt-2"}
          left-1/2 -translate-x-1/2
          px-2 py-1 rounded-md text-xs text-white
          bg-black/80 dark:bg-white/20 backdrop-blur
          opacity-0 group-hover:opacity-100
          pointer-events-none transition whitespace-nowrap
          z-20
        `}
      >
        {label}
      </div>
    </div>
  );
}
