import TextArea from "./TextArea";

export default {
  title: "UI/TextArea",
  component: TextArea,
};

export const Default = {
  args: {
    label: "Description",
    placeholder: "Enter task description...",
  },
};

export const Required = {
  args: {
    label: "Description",
    required: true,
  },
};

export const Error = {
  args: {
    label: "Description",
    required: true,
    error: true,
    errorMessage: "Description is required",
  },
};

export const CustomRows = {
  args: {
    label: "Description",
    rows: 6,
  },
};
