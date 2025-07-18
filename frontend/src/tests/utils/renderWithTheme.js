import React from "react";
import { render } from "@testing-library/react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { makeMuiTheme } from "../../styles/muiTheme";
import { defaultTheme as styledTheme } from "../../styles/theme";

const muiTheme = makeMuiTheme({
  primary: "#1976d2",
  text: "#ffffff",
  background: "#f5f5f5",
  surface: "#ffffff",
  fonts: {
    base: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export const renderWithTheme = (ui, options) =>
  render(
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={styledTheme}>{ui}</StyledThemeProvider>
    </MuiThemeProvider>,
    options
  );
