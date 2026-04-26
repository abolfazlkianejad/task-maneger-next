import Input from "./Input";

export default {
  title: "UI/Input",
  component: Input,
};

export const Default = {
  args: {
    label: "Task Title",
    placeholder: "Enter title...",
  },
};

export const Required = {
  args: {
    label: "Task Title",
    required: true,
  },
};

export const Error = {
  args: {
    label: "Task Title",
    required: true,
    error: true,
    errorMessage: "Title is required",
  },
};
