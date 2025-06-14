import React, { useState } from "react";
import AuthFormLayout from "../components/AuthFormLayout";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Alert } from "@mui/material";
import config from "../config/config";
import Button from "../components/Button";

const ChangePassword = ({ currentUser }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  // Username field is visually hidden - it's only present to avoid accessibility warnings
  const [username, setUsername] = useState(currentUser || "");
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send a request to the backend to reset password

      const response = await axios.post(
        `${config.apiUrl}/auth/change-password`,
        { username: currentUser, currentPassword, newPassword }
      );

      setSuccessMessage(response.data.message);

      // Show success message for 1 second, then redirect to profile page
      setTimeout(() => {
        navigate("/profile");
      }, 1000);
    } catch (error) {
      console.error("Error changing password:", error);
      setErrorMessage(
        error.response.data.message
          ? "Failed to change password - " + error.response.data.message
          : "Failed to change password"
      );
      // Show error message for 1 second, then reset fields
      setTimeout(() => {
        setErrorMessage(null);
        setCurrentPassword("");
        setNewPassword("");
      }, 1000);
    }
  };

  return (
    <AuthFormLayout title="Change Password">
      <div className="change-password-container">
        {successMessage && <Alert severity="success">{successMessage}</Alert>}
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
        <form onSubmit={handleSubmit}>
          {/* Visually hidden username field for accessibility */}
          <div className="form-group" hidden>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              value={username || ""}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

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
