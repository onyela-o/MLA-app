import React from "react";
import { render } from "@testing-library/react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { muiTheme } from "../../styles/muiTheme";
import { theme } from "../../styles/theme";
import { GlobalStyle } from "../../styles/GlobalStyle";

export const renderWithTheme = (ui, options) =>
  render(
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={theme}>
        <>
          <GlobalStyle />
          {ui}
        </>
      </StyledThemeProvider>
    </MuiThemeProvider>,
    options
  );
