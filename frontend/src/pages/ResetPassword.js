import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Alert } from "@mui/material";
import config from "../config/config";
import AuthFormLayout from "../components/AuthFormLayout";
import Button from "../components/Button";

const ResetPassword = () => {
  const [username, setUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send a request to the backend to reset password
      const {
        data: { resetToken },
      } = await axios.post(`${config.apiUrl}/auth/request-password-reset`, {
        username,
      });
      const body = { resetToken, newPassword };
      const response = await axios.post(
        `${config.apiUrl}/auth/reset-password`,
        body
      );

      setSuccessMessage(response.data.message);

      // Show success message for 1 second, then redirect to login page
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      console.error("Error resetting password:", error);
      setErrorMessage(
        error.response.data.message
          ? "Failed to change password - " + error.response.data.message
          : "Failed to change password"
      );
      // Show error message for 1 second, then reset fields
      setTimeout(() => {
        setErrorMessage(null);
        setUsername("");
        setNewPassword("");
      }, 1000);
    }
  };

  return (
    <AuthFormLayout title="Reset Password">
      <div className="reset-password-container">
        {successMessage && <Alert severity="success">{successMessage}</Alert>}
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username" hidden>
              Username
            </label>
            <input
              className="form-control"
              id="username"
              autoComplete="username"
              placeholder="Enter username"
              onChange={(e) => setUsername(e.target.value)}
              value={username || ""}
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
              Reset my password
            </Button>
          </div>
        </form>
        <p className="mt-3">
          Remembered your password? <Link to="/login">Login here</Link>
        </p>
      </div>
    </AuthFormLayout>
  );
};

export default ResetPassword;
