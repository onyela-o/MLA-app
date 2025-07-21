import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Alert } from "@mui/material";
import AuthFormLayout from "../../components/AuthFormLayout";
import Button from "../../components/Button";
import { reportError } from "../../utils/reportError";

import { auth } from "../../firebase";
import { verifyPasswordResetCode, confirmPasswordReset } from "firebase/auth";

import { validatePassword } from "./Validation";

/**
 * This component handles the final step of the password reset process using Firebase Authentication.
 * It's shown when a user clicks the reset link sent to their email (containing an oobCode query parameter).
 *
 * When the component renders, it verifies the reset code in the URL.
 * If the code is valid, the user can enter and submit a new password.
 * The save button is only enabled if the password is valid.
 *
 * Once the new password is submitted and accepted in Firebase, a success message is shown.
 */
const ConfirmResetPassword = () => {
  const [searchParams] = useSearchParams();

  const [newPassword, setNewPassword] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isValid, setIsValid] = useState(false);

  // Get the reset code (oobCode) from the URL parameters
  const oobCode = searchParams.get("oobCode");

  // Watch the new password input and validate it
  useEffect(() => {
    const { valid } = validatePassword(newPassword);
    // Updates the isValid state so that submit button can be enabled/disabled accordingly
    setIsValid(valid);
  }, [newPassword]);

  // When the component renders, verify the password reset code from the URL
  useEffect(() => {
    const verifyResetCode = async () => {
      // If there is no code in the URL, show an error and stop loading
      if (!oobCode) {
        setErrorMessage("No reset code found.");
        setLoading(false);
        return;
      }
      try {
        // Attempt to verify the code with Firebase
        const emailFromCode = await verifyPasswordResetCode(auth, oobCode);
        // If valid, store the email linked to the code
        setEmail(emailFromCode);
      } catch (error) {
        setErrorMessage("Invalid or expired reset code.");
      } finally {
        setLoading(false);
      }
    };
    // Run the verification
    verifyResetCode();
  }, [oobCode]);

  // Handles form submission to confirm the password reset
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Double-check that the password is valid before proceeding
    const { valid, error } = validatePassword(newPassword);
    if (!valid) {
      setErrorMessage(error);
      return;
    }

    try {
      // Submit the new password to Firebase using the reset code
      await confirmPasswordReset(auth, oobCode, newPassword);
      setSuccessMessage("Password has been reset successfully!");
    } catch (error) {
      reportError(error, "password-reset", {
        step: "confirm-reset",
        email,
      });
      setErrorMessage(error.message || "Could not reset password.");
    }
  };

  if (loading) return <p>Verifying reset link...</p>;

  return (
    <AuthFormLayout title="Set a New Password">
      <div className="confirm-reset-container">
        {successMessage && <Alert severity="success">{successMessage}</Alert>}
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

        {!successMessage && !errorMessage && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="new-password" hidden>
                New Password
              </label>
              <input
                className="form-control"
                id="new-password"
                placeholder="Enter new password"
                type="password"
                autoComplete="new-password"
                onChange={(e) => setNewPassword(e.target.value)}
                value={newPassword || ""}
                required
                minLength={6}
                pattern="(?=.*[A-Z])(?=.*\d).{6,}"
                title="Must be at least 6 characters, with one uppercase letter and one number"
              />
            </div>

            <div style={{ marginTop: "1.5rem" }}>
              <Button type="submit" fullWidth size="medium" disabled={!isValid}>
                Set new password
              </Button>
            </div>
          </form>
        )}
      </div>
    </AuthFormLayout>
  );
};

export default ConfirmResetPassword;
