import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Alert } from "@mui/material";
import AuthFormLayout from "../../components/AuthFormLayout";
import Button from "../../components/Button";

import { auth } from "../../firebase";
import { verifyPasswordResetCode, confirmPasswordReset } from "firebase/auth";

import { validatePassword } from "./Validation";

const ConfirmResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isValid, setIsValid] = useState(false);

  const oobCode = searchParams.get("oobCode");

  useEffect(() => {
    const { valid } = validatePassword(newPassword);
    setIsValid(valid);
  }, [newPassword]);

  useEffect(() => {
    const verifyCode = async () => {
      try {
        const emailFromCode = await verifyPasswordResetCode(auth, oobCode);
        setEmail(emailFromCode);
        setLoading(false);
      } catch (error) {
        setErrorMessage("Invalid or expired reset code.");
        setLoading(false);
      }
    };

    if (oobCode) verifyCode();
    else {
      setErrorMessage("No reset code found.");
      setLoading(false);
    }
  }, [oobCode]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { valid, error } = validatePassword(newPassword);
    if (!valid) {
      setErrorMessage(error);
      return;
    }

    try {
      await confirmPasswordReset(auth, oobCode, newPassword);
      setSuccessMessage("Password has been reset successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      console.error("Reset error:", error);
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
