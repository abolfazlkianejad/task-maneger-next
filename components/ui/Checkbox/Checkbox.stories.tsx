import Checkbox from "./Checkbox";

export default {
  title: "UI/Checkbox",
  component: Checkbox,
};

export const Default = {
  args: {
    label: "Mark as done",
  },
};

export const Checked = {
  args: {
    label: "Completed task",
    checked: true,
  },
};

export const CompletedState = {
  args: {
    label: "This task is finished",
    checked: true,
    isCompleted: true,
    disabled: true,
  },
};

export const Error = {
  args: {
    label: "Accept terms",
    error: true,
    errorMessage: "You must check this",
  },
};
