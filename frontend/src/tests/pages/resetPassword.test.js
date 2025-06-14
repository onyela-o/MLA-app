import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";
import ResetPassword from "../components/resetPassword";
import React from "react";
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

  test("renders ResetPassword component correctly", () => {
    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    expect(screen.getByText(/Reset Password/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter username/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Enter new password/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Reset my password/i)).toBeInTheDocument();
    expect(screen.getByText(/Remembered your password\?/i)).toBeInTheDocument();
  });

  test("displays success message and navigates to login on successful password reset after a 2 second delay", async () => {
    axios.post.mockResolvedValueOnce({ data: { resetToken: "mockToken" } });
    axios.post.mockResolvedValueOnce({
      data: { message: "Password reset successfully" },
    });

    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/Enter username/i), {
      target: { value: "testuser" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.click(screen.getByText(/Reset my password/i));

    await waitFor(() => {
      expect(
        screen.getByText(/Password reset successfully/i)
      ).toBeInTheDocument();
    });

    jest.advanceTimersByTime(3000);

    await waitFor(() => {
      expect(navigate).toHaveBeenCalledWith("/login");
    });
  });

  //   test('displays error message on failed password reset', async () => {
  //     axios.post.mockRejectedValueOnce({
  //       response: { data: { message: 'Invalid username' } },
  //     })

  //     render(
  //       <BrowserRouter>
  //         <ResetPassword />
  //       </BrowserRouter>
  //     )

  //     fireEvent.change(screen.getByPlaceholderText(/Enter username/i), {
  //       target: { value: 'invaliduser' },
  //     })
  //     fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
  //       target: { value: 'newpassword123' },
  //     })
  //     fireEvent.click(screen.getByText(/Reset my password/i))

  //     await waitFor(() => {
  //       expect(
  //         screen.getByText(/Failed to reset password - Invalid username/i)
  //       ).toBeInTheDocument()
  //     })
  //   })

  test("displays error message on failed password reset", async () => {
    // Mock console.error and console.warn to no-op
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const consoleWarnSpy = jest
      .spyOn(console, "warn")
      .mockImplementation(() => {});

    axios.post.mockRejectedValueOnce({
      response: { data: { message: "Invalid username" } },
    });

    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/Enter username/i), {
      target: { value: "invaliduser" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.click(screen.getByText(/Reset my password/i));

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to reset password - Invalid username/i)
      ).toBeInTheDocument();
    });

    // Restore original console methods after test finishes
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
  });
});
