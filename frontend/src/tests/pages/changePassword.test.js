import React from "react";
import { screen, render, fireEvent, waitFor } from "@testing-library/react";
import ChangePassword from "../../pages/Password/ChangePassword";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { makeMuiTheme } from "../../styles/muiTheme";
import { defaultTheme as styledTheme } from "../../styles/theme.default";
import * as router from "react-router";

import { reauthenticateWithCredential, updatePassword } from "firebase/auth";

const muiTheme = makeMuiTheme(styledTheme);
const navigate = jest.fn();

let mockAuthUser = { email: "test@example.com" };

jest.mock("firebase/auth", () => ({
  EmailAuthProvider: { credential: jest.fn() },
  reauthenticateWithCredential: jest.fn(),
  updatePassword: jest.fn(),
  getAuth: () => ({
    get currentUser() {
      return mockAuthUser;
    },
  }),
}));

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
    mockAuthUser = { email: "test@example.com" };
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

  test("successfully updates password and navigates", async () => {
    reauthenticateWithCredential.mockResolvedValueOnce();
    updatePassword.mockResolvedValueOnce();

    renderWithProviders(<ChangePassword />);

    fireEvent.change(screen.getByPlaceholderText(/Enter current password/i), {
      target: { value: "oldpassword123" },
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "Newpassword456" },
    });

    fireEvent.click(screen.getByText(/Update my password/i));

    await waitFor(() =>
      expect(screen.getByText(/Password changed successfully/i)).toBeInTheDocument()
    );

    jest.advanceTimersByTime(2000);

    await waitFor(() => {
      expect(navigate).toHaveBeenCalledWith("/profile");
    });
  });

  test("shows error if current password is incorrect", async () => {
    // Simulate failure with Firebase-style error code
    reauthenticateWithCredential.mockRejectedValueOnce({ code: "auth/invalid-credential" });

    renderWithProviders(<ChangePassword />);

    fireEvent.change(screen.getByPlaceholderText(/Enter current password/i), {
      target: { value: "wrongpassword" },
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "Newpassword123" },
    });

    fireEvent.click(screen.getByText(/Update my password/i));

    await waitFor(() => {
      expect(screen.getByText(/Your current password is incorrect/i)).toBeInTheDocument();
    });

    jest.advanceTimersByTime(3000);

    await waitFor(() => {
      expect(screen.queryByText(/Your current password is incorrect/i)).not.toBeInTheDocument();
    });
  });

  test("shows error if updating password fails unexpectedly", async () => {
    // Simulate successful reauthentication
    reauthenticateWithCredential.mockResolvedValueOnce();
    // Simulate failure at updatePassword step
    updatePassword.mockRejectedValueOnce(new Error("Unexpected error"));

    renderWithProviders(<ChangePassword />);

    fireEvent.change(screen.getByPlaceholderText(/Enter current password/i), {
      target: { value: "correctpassword" },
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "Newpassword123" },
    });

    fireEvent.click(screen.getByText(/Update my password/i));

    await waitFor(() => {
      expect(screen.getByText(/Failed to change password/i)).toBeInTheDocument();
    });

    jest.advanceTimersByTime(3000);

    await waitFor(() => {
      expect(screen.queryByText(/Failed to change password/i)).not.toBeInTheDocument();
    });
  });
  test("shows error if user is not authenticated", async () => {
    mockAuthUser = null; // overrides the currentUser

    renderWithProviders(<ChangePassword />);

    fireEvent.change(screen.getByPlaceholderText(/Enter current password/i), {
      target: { value: "doesntmatter" },
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "doesntmatter" },
    });

    fireEvent.click(screen.getByText(/Update my password/i));

    await waitFor(() => expect(screen.getByText(/User not authenticated/i)).toBeInTheDocument());
  });

  test("shows validation error if new password is too weak", async () => {
    renderWithProviders(<ChangePassword />);

    fireEvent.change(screen.getByPlaceholderText(/Enter current password/i), {
      target: { value: "ValidCurrent123" },
    });

    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "abc" }, // too short, no uppercase, no number
    });

    fireEvent.click(screen.getByText(/Update my password/i));

    await waitFor(() =>
      expect(screen.getByText(/Password must be at least 6 characters/i)).toBeInTheDocument()
    );
  });
});
