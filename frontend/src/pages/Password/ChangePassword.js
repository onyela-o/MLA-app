import React, { useState } from "react";
import AuthFormLayout from "../../components/AuthFormLayout";
import { useNavigate } from "react-router-dom";
import { Alert } from "@mui/material";
import Button from "../../components/Button";

import { auth } from "../../firebase";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";

import { validatePassword } from "./Validation";

/**
 * This component allows a logged-in user to update their password.
 * It requires the user to re-authenticate using their current password,
 * as Firebase enforces reauthentication before sensitive operations.
 *
 * The user must input their current password and a new one that passes
 * the defined validation rules. On success, a confirmation message is shown,
 * followed by a redirect to the profile page.
 *
 * This form is protected and should only be accessible to authenticated users.
 */
const ChangePassword = ({ currentUser }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = auth.currentUser;

      if (!user || !user.email) {
        setErrorMessage("User not authenticated.");
        return;
      }

      const { valid, error } = validatePassword(newPassword);
      if (!valid) {
        setErrorMessage(error);
        return;
      }

      try {
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);
        await updatePassword(user, newPassword);

        setSuccessMessage("Password changed successfully");

        // Show success message for 2 seconds, then redirect to profile page
        setTimeout(() => {
          navigate("/profile");
        }, 2000);
      } catch (error) {
        const message =
          error?.code === "auth/invalid-credential"
            ? "Your current password is incorrect."
            : "Failed to change password.";

        setErrorMessage(message);
        setTimeout(() => {
          setErrorMessage(null);
          setCurrentPassword("");
          setNewPassword("");
        }, 3000);
      }
    } catch (err) {
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <AuthFormLayout title="Change Password">
      <div className="change-password-container">
        {successMessage && <Alert severity="success">{successMessage}</Alert>}
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
        <form onSubmit={handleSubmit}>
          {/* Current Password */}
          <div className="form-group">
            <label htmlFor="current-password" hidden>
              Current Password
            </label>
            <input
              className="form-control"
              id="current-password"
              autoComplete="current-password"
              type="password"
              placeholder="Enter current password"
              onChange={(e) => setCurrentPassword(e.target.value)}
              value={currentPassword || ""}
            />
          </div>

          {/* New Password */}
          <div className="form-group" style={{ marginTop: "1rem" }}>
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
            />
          </div>

          {/* Submit Button */}
          <div style={{ marginTop: "1.5rem" }}>
            <Button type="submit" fullWidth size="medium">
              Update my password
            </Button>
          </div>
        </form>
      </div>
    </AuthFormLayout>
  );
};

export default ChangePassword;
