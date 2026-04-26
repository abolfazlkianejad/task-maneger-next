import "../app/globals.css";

export const parameters = {
  layout: "centered",
  backgrounds: {
    default: "transparent",
    values: [{ name: "transparent", value: "transparent" }],
  },
};

export const globalTypes = {
  theme: {
    name: "Theme",
    description: "Light / Dark mode",
    defaultValue: "light",
    toolbar: {
      icon: "circlehollow",
      items: [
        { value: "light", title: "Light" },
        { value: "dark", title: "Dark" },
      ],
      dynamicTitle: true,
    },
  },
};

export const decorators = [
  (Story, context) => {
    const theme = context.globals.theme;

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    return Story();
  },
];
