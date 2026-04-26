import { CheckboxProps } from "@mui/material";

export interface CustomCheckboxProps extends CheckboxProps {
  label?: string;
  errorMessage?: string;
  isCompleted?: boolean; // برای استایل خاص زمان تکمیل شدن
}
