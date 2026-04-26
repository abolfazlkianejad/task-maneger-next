"use client";

import clsx from "clsx";
import { CustomButtonProps, ButtonVariant, ButtonSize } from "./Button.types";

export default function CustomButton({
  children,
  loading = false,
  variantStyle = "primary",
  sizeStyle = "md",
  className,
  disabled,
  ...props
}: CustomButtonProps) {
  const variantClasses: Record<ButtonVariant, string> = {
    primary: "bg-primary text-white hover:bg-blue-700 disabled:bg-blue-400",
    danger: "bg-danger text-white hover:bg-red-700 disabled:bg-red-400",
    outline:
      "border border-gray-400 text-gray-200 hover:bg-gray-700 disabled:opacity-50",
  };

  const sizeClasses: Record<ButtonSize, string> = {
    sm: "px-3 py-3 text-sm rounded-[20px]",
    md: "px-6 py-3 text-base rounded-[10px]",
    lg: "p-[10px] text-lg w-[100%] min-w-[200px] rounded-[10px]",
  };

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={clsx(
        "normal-case shadow-none transition-all flex items-center justify-center gap-2",
        "disabled:cursor-not-allowed",
        variantClasses[variantStyle],
        sizeClasses[sizeStyle],
        className,
      )}
    >
      {loading && (
        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      )}
      {!loading && children}
    </button>
  );
}
