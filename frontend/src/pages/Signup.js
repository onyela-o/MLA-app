import React, { useState } from "react";
import { Form, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import AuthFormLayout from "../components/AuthFormLayout";
import { useFirebaseSignup } from "../hooks/useFirebaseSignup";
import { useGoogleLogin } from "../hooks/useGoogleLogin";

const Signup = ({ onSignup }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { signup } = useFirebaseSignup();
  const { login: googleLogin } = useGoogleLogin();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const result = await signup(formData);

      if (result) {
        onSignup(result.email);
      } else {
        setError("Signup failed. Please try again.");
      }
    } catch (err) {
      setError("Signup failed. Please try again.");
    }
  };

  const handleGoogleSignup = async () => {
    setError("");

    try {
      const result = await googleLogin();
      if (result) {
        onSignup(result.email);
      } else {
        setError("Google sign up failed");
      }
    } catch (err) {
      setError("Google sign up failed");
    }
  };

  return (
    <AuthFormLayout title="Sign Up">
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSignup}>
        <Form.Group controlId="formEmail" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </Form.Group>

        <Form.Group controlId="formPassword" className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </Form.Group>

        <Button type="submit" fullWidth size="medium">
          Sign Up
        </Button>
      </Form>

      <Button
        onClick={handleGoogleSignup}
        fullWidth
        size="medium"
        variant="outline"
        className="mt-3"
      >
        Continue with Google
      </Button>

      <p className="mt-3 text-center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthFormLayout>
  );
};

export default Signup;
