import React from "react";
import CustomButton from "./Button";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import "../../../app/globals.css";

const theme = createTheme({
  palette: {
    mode: "dark",
  },
});

export default {
  title: "UI/Button",
  component: CustomButton,
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <Story />
      </ThemeProvider>
    ),
  ],
};

// Ladle-friendly stories:
export const Primary = () => (
  <CustomButton variantStyle="primary">Click Me</CustomButton>
);

export const Danger = () => (
  <CustomButton variantStyle="danger">Delete</CustomButton>
);

export const Loading = () => <CustomButton loading>Loading...</CustomButton>;

export const Large = () => (
  <CustomButton sizeStyle="lg">Big Button</CustomButton>
);
