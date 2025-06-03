import React, { useState } from "react";
import { Form, Alert } from "react-bootstrap";
import axios from "axios";
import { Link } from "react-router-dom";
import config from "../config/config";
import Button from "../components/Button";
import AuthFormLayout from "../components/AuthFormLayout";
import { useSignup } from "../hooks/useSignup";

const Signup = ({ onSignup }) => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const { signup } = useSignup();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await signup(formData);

      if (response === "User registered successfully!") {
        onSignup(formData.username);
      } else {
        setError(response);
      }
    } catch (err) {
      setError("Signup failed. Please try again.");
    }
  };

  return (
    <AuthFormLayout title="Sign Up">
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSignup}>
        <Form.Group controlId="formUsername" className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter username"
            name="username"
            value={formData.username}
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

      <p className="mt-3 text-center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthFormLayout>
  );
};

export default Signup;
