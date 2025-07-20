import React from "react";
import { MemoryRouter } from "react-router-dom";
import { screen, render, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { makeMuiTheme } from "../../styles/muiTheme";
import { defaultTheme as styledTheme } from "../../styles/theme.default";
import { confirmPasswordReset } from "firebase/auth";

import ConfirmResetPassword from "../../pages/Password/ConfirmResetPassword";

const muiTheme = makeMuiTheme(styledTheme);

jest.mock("firebase/auth", () => ({
  verifyPasswordResetCode: jest.fn(() => Promise.resolve("test@example.com")),
  confirmPasswordReset: jest.fn(() => Promise.resolve()),
  getAuth: () => ({}),
}));

const renderWithProviders = (ui) =>
  render(
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={styledTheme}>
        <MemoryRouter initialEntries={["/reset-password?oobCode=testCode"]}>{ui}</MemoryRouter>
      </StyledThemeProvider>
    </MuiThemeProvider>
  );

test("resets password successfully and shows success message", async () => {
  renderWithProviders(<ConfirmResetPassword />);

  const input = await screen.findByPlaceholderText(/Enter new password/i);
  fireEvent.change(input, { target: { value: "ValidPassword123" } });

  fireEvent.click(screen.getByText(/Set new password/i));

  expect(await screen.findByText(/Password has been reset successfully/i)).toBeInTheDocument();

  expect(confirmPasswordReset).toHaveBeenCalled();
});
