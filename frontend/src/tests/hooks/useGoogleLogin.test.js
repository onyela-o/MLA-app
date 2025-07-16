import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useGoogleLogin } from "../../hooks/useGoogleLogin";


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
  const { login } = useGoogleLogin();

  const handleClick = async () => {
    const result = await login();
    onResult(result);
  };

  return <button onClick={handleClick}>Login with Google</button>;
};

describe("useGoogleLogin", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("logs in successfully", async () => {
    const idToken = "fake-token";
    const userEmail = "test@example.com";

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

    fireEvent.click(screen.getByText("Login with Google"));

    await waitFor(() => {
      expect(onResult).toHaveBeenCalledWith({
        token: idToken,
        email: userEmail,
      });
    });
  });
});

