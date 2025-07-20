import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Alert } from "@mui/material";
import AuthFormLayout from "../../components/AuthFormLayout";
import Button from "../../components/Button";

import { auth } from "../../firebase";
import { sendPasswordResetEmail } from "firebase/auth";

const ResetPassword = () => {
  const [email, setEmail] = useState(""); // Replaced "username" with "email"
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);

      setSuccessMessage("Password reset email sent. Please check your inbox.");

      // Optional: Clear field after short delay
      setTimeout(() => {
        setSuccessMessage(null);
        setEmail("");
      }, 3000);
    } catch (error) {
      setErrorMessage("Failed to send password reset email.");
      setTimeout(() => {
        setErrorMessage(null);
        setEmail("");
      }, 2000);
    }
  };

  return (
    <AuthFormLayout title="Reset Password">
      <div className="reset-password-container">
        {successMessage && <Alert severity="success">{successMessage}</Alert>}
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" hidden>
              Email
            </label>
            <input
              className="form-control"
              id="email"
              autoComplete="email"
              placeholder="Enter your email"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email || ""}
              required
            />
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <Button type="submit" fullWidth size="medium">
              Send reset email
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
