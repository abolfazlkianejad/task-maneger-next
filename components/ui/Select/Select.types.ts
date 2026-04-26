export interface OptionType {
  label: string;
  value: string;
}

export interface CustomSelectProps {
  label: string;
  options: OptionType[];

  value: OptionType;
  onChange: (value: OptionType) => void;

  required?: boolean;
  errorMessage?: string;
}
