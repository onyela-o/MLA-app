import React from "react";
import { screen } from "@testing-library/react";
import ResetPassword from "../../pages/Password/ResetPassword";
import { BrowserRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { makeMuiTheme } from "../../styles/muiTheme";
import { defaultTheme as styledTheme } from "../../styles/theme.default";
import * as router from "react-router";

import { sendPasswordResetEmail } from "firebase/auth";

const navigate = jest.fn();
const muiTheme = makeMuiTheme(styledTheme);

jest.mock("firebase/auth", () => ({
  sendPasswordResetEmail: jest.fn(),
  getAuth: () => ({}), // this can be empty as we are only mocking sending email
}));

describe("ResetPassword Component", () => {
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

  const renderWithRouterAndTheme = (ui) =>
    render(
      <MuiThemeProvider theme={muiTheme}>
        <StyledThemeProvider theme={styledTheme}>
          <BrowserRouter>{ui}</BrowserRouter>
        </StyledThemeProvider>
      </MuiThemeProvider>
    );

  test("renders ResetPassword component correctly", () => {
    renderWithRouterAndTheme(<ResetPassword />);

    expect(screen.getByText(/Reset Password/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter your email/i)).toBeInTheDocument();
    expect(screen.getByText(/Send reset email/i)).toBeInTheDocument();
    expect(screen.getByText(/Remembered your password\?/i)).toBeInTheDocument();
  });
});
