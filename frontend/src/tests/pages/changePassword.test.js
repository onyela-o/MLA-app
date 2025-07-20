import React from "react";
import { screen, render } from "@testing-library/react";
import ChangePassword from "../../pages/password/ChangePassword";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { makeMuiTheme } from "../../styles/muiTheme";
import { defaultTheme as styledTheme } from "../../styles/theme.default";
import * as router from "react-router";

const muiTheme = makeMuiTheme(styledTheme);

const navigate = jest.fn();

describe("ChangePassword Component", () => {
  let consoleErrorSpy;
  let consoleWarnSpy;

  beforeAll(() => {
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    consoleWarnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterAll(() => {
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
  });

  beforeEach(() => {
    jest.spyOn(router, "useNavigate").mockImplementation(() => navigate);
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  const renderWithProviders = (ui) =>
    render(
      <MuiThemeProvider theme={muiTheme}>
        <StyledThemeProvider theme={styledTheme}>
          <BrowserRouter>{ui}</BrowserRouter>
        </StyledThemeProvider>
      </MuiThemeProvider>
    );

  test("renders ChangePassword component correctly", () => {
    renderWithProviders(<ChangePassword />);

    expect(screen.getByText(/Change Password/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter current password/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter new password/i)).toBeInTheDocument();
    expect(screen.getByText(/Update my password/i)).toBeInTheDocument();
  });
});
