import { BadgeProps } from "./Badge.types";
import clsx from "clsx";

const variantStyles = {
  High: "bg-red-500/20 text-red-400 border-red-500/40",
  Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
  Low: "bg-green-500/20 text-green-400 border-green-500/40",
} as const;

export default function Badge({ label, variant = "Low" }: BadgeProps) {
  return (
    <span
      className={clsx(
        "text-xs px-2 py-1 rounded-md border font-medium",
        variantStyles[variant], 
      )}
    >
      {label}
    </span>
  );
}
