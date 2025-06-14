import React from "react";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import ChangePassword from "../../pages/ChangePassword";
import { BrowserRouter } from "react-router-dom";
import { renderWithTheme } from "../utils/renderWithTheme";
import * as router from "react-router";

jest.mock("axios");

const navigate = jest.fn();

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

  const renderWithRouterAndTheme = (ui) => {
    return renderWithTheme(<BrowserRouter>{ui}</BrowserRouter>);
  };

  test("renders ChangePassword component correctly", () => {
    renderWithRouterAndTheme(<ChangePassword />);

    expect(screen.getByText(/Change Password/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Enter current password/i)
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Enter new password/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Update my password/i)).toBeInTheDocument();
  });

  test("displays success message and navigates to profile page on successful password change after a 1 second delay", async () => {
    axios.post.mockResolvedValueOnce({
      data: { message: "Password reset successfully" },
    });

    renderWithRouterAndTheme(<ChangePassword />);

    fireEvent.change(screen.getByPlaceholderText(/Enter current password/i), {
      target: { value: "oldpassword123" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.click(screen.getByText(/Update my password/i));

    await waitFor(() => {
      expect(
        screen.getByText(/Password reset successfully/i)
      ).toBeInTheDocument();
    });

    jest.advanceTimersByTime(3000);

    await waitFor(() => {
      expect(navigate).toHaveBeenCalledWith("/profile");
    });
  });

  test("displays error message on failed password change", async () => {
    axios.post.mockRejectedValueOnce({
      response: { data: { message: "Current password is incorrect" } },
    });

    renderWithRouterAndTheme(<ChangePassword />);

    fireEvent.change(screen.getByPlaceholderText(/Enter current password/i), {
      target: { value: "oldpassword123" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.click(screen.getByText(/Update my password/i));

    await waitFor(() => {
      expect(
        screen.getByText(
          /Failed to change password - Current password is incorrect/i
        )
      ).toBeInTheDocument();
    });
  });
});
