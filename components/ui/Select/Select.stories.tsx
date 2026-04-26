import Select from "./Select";

export default {
  title: "UI/Select",
  component: Select,
};

const options = [
  { label: "بالا", value: "high" },
  { label: "متوسط", value: "medium" },
  { label: "کم", value: "low" },
];

export const Default = {
  args: {
    label: "Priority",
    options,
  },
};

export const Required = {
  args: {
    label: "Priority",
    required: true,
    options,
  },
};

export const Error = {
  args: {
    label: "Priority",
    required: true,
    error: true,
    errorMessage: "Priority is required",
    options,
  },
};
