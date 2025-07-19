import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useGoogleSignup } from "../../hooks/useGoogleSignup";

jest.mock("../../firebase", () => ({
  auth: {
    signOut: jest.fn(),
  },
}));

jest.mock("firebase/auth", () => ({
  GoogleAuthProvider: jest.fn(),
  signInWithPopup: jest.fn(),
}));

jest.mock("../../api/createAuthenticatedApi", () => ({
  createAuthenticatedApi: jest.fn(),
}));

const TestComponent = ({ onResult }) => {
  const { signup } = useGoogleSignup();

  const handleClick = async () => {
    const result = await signup();
    onResult(result);
  };

  return <button onClick={handleClick}>Sign up with Google</button>;
};

describe("useGoogleSignup", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("signs up successfully", async () => {
    const idToken = "fake-signup-token";
    const userEmail = "newuser@example.com";

    const { signInWithPopup } = require("firebase/auth");
    signInWithPopup.mockResolvedValue({
      user: {
        email: userEmail,
        getIdToken: jest.fn().mockResolvedValue(idToken),
      },
    });

    const apiGet = jest.fn().mockResolvedValue({ status: 200 });
    const { createAuthenticatedApi } = require("../../api/createAuthenticatedApi");
    createAuthenticatedApi.mockReturnValue({
      get: apiGet,
    });

    const onResult = jest.fn();

    render(<TestComponent onResult={onResult} />);

    fireEvent.click(screen.getByText("Sign up with Google"));

    await waitFor(() => {
      expect(onResult).toHaveBeenCalledWith({
        token: idToken,
        email: userEmail,
      });
    });

    expect(apiGet).toHaveBeenCalledWith("/me", {
      headers: { "X-User-Signup": "true" },
    });
  });

  it("returns error if backend responds with non-200", async () => {
    const { signInWithPopup } = require("firebase/auth");
    signInWithPopup.mockResolvedValue({
      user: {
        email: "test@example.com",
        getIdToken: jest.fn().mockResolvedValue("token"),
      },
    });

    const apiGet = jest.fn().mockResolvedValue({ status: 500 });
    const { createAuthenticatedApi } = require("../../api/createAuthenticatedApi");
    createAuthenticatedApi.mockReturnValue({
      get: apiGet,
    });

    const onResult = jest.fn();

    render(<TestComponent onResult={onResult} />);

    fireEvent.click(screen.getByText("Sign up with Google"));

    await waitFor(() => {
      expect(onResult).toHaveBeenCalledWith({
        error: "Failed to register your account. Please try again.",
      });
    });
  });

  it("returns error on Firebase error", async () => {
    const { signInWithPopup } = require("firebase/auth");
    signInWithPopup.mockRejectedValue(new Error("Popup blocked"));

    const onResult = jest.fn();

    render(<TestComponent onResult={onResult} />);

    fireEvent.click(screen.getByText("Sign up with Google"));

    await waitFor(() => {
      expect(onResult).toHaveBeenCalledWith({
        error: "Google sign-up failed. Please try again.",
      });
    });
  });
});
