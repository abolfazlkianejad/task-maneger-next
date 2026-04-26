import { ButtonProps } from "@mui/material";

export type ButtonVariant = "primary" | "danger" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface CustomButtonProps extends ButtonProps {
  loading?: boolean;
  variantStyle?: ButtonVariant;
  sizeStyle?: ButtonSize;
}
