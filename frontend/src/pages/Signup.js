import React, { useState } from "react";
import { Form, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import { GoogleAuthButton } from "../components/GoogleAuthButton";
import AuthFormLayout from "../components/AuthFormLayout";
import { useFirebaseSignup } from "../hooks/useFirebaseSignup";
import VoiceRecognition from "../components/VoiceRecognition";
import VoiceToggle from "../components/VoiceToggle/VoiceToggle";

import { cleanEmailVoiceToText } from "../helpers/cleanEmailSpeech";
import { useHandleGoogleAuth } from "../hooks/useHandleGoogleAuth";

const Signup = ({ onSignup }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [voiceEnabled, setVoiceEnabled ] = useState(false);

  const { signup } = useFirebaseSignup();
  const googleAuthHandler = useHandleGoogleAuth({ mode: "signup", onSuccess: onSignup, setError });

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
    const result = await googleAuthHandler();
    if (result) {
      onSignup(result.email);
    }
  };

  return (
    <AuthFormLayout title="Sign Up">
      {error && <Alert variant="danger">{error}</Alert>}
      <div>
        <VoiceToggle
          voiceEnabled={voiceEnabled}
          setVoiceEnabled={setVoiceEnabled}
        />
      </div>
      <Form onSubmit={handleSignup}>
        <Form.Group controlId="formEmail" className="mb-3">
          <Form.Label>Email</Form.Label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <Form.Control
              type="email"
              placeholder="Enter email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            { voiceEnabled && (
            <VoiceRecognition
              onResult={(text) => {
                const cleanedText = cleanEmailVoiceToText(text);
                setFormData((prev) => ({
                  ...prev,
                  email: cleanedText,
                }));
              }}
            />
            )}
          </div>
        </Form.Group>

        <Form.Group controlId="formPassword" className="mb-3">
          <Form.Label>Password</Form.Label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <Form.Control
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
            { voiceEnabled && (
            <VoiceRecognition
              onResult={(text) => {
                setFormData((prev) => ({
                  ...prev,
                  password: text,
                }));
              }}
            />
            )}
          </div>
        </Form.Group>

        <Button type="submit" fullWidth size="medium">
          Sign Up
        </Button>
      </Form>

      <GoogleAuthButton onClick={handleGoogleSignup} />

      <p className="mt-3 text-center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthFormLayout>
  );
};

export default Signup;
