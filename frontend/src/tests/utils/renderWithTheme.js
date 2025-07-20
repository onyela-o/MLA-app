import React from "react";
import { render } from "@testing-library/react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { GlobalStyle } from "../../styles/GlobalStyle";
import { defaultTheme as theme } from "../../styles/theme.default";
import { makeMuiTheme } from "../../styles/muiTheme";

const muiTheme = makeMuiTheme(theme);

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
