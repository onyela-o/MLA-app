

import React from "react";
import { render } from "@testing-library/react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { muiTheme } from "../../styles/muiTheme";
import { defaultTheme as styledTheme } from "../../styles/theme";

export const renderWithTheme = (ui, options) =>
  render(
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={styledTheme}>
        {ui}
      </StyledThemeProvider>
    </MuiThemeProvider>,
    options
  );

