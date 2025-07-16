import { useState } from "react";
import { Form, Alert } from "react-bootstrap";
import Button from "../components/Button";
import { GoogleAuthButton } from "../components/GoogleAuthButton";
import { Link } from "react-router-dom";
import AuthFormLayout from "../components/AuthFormLayout";
import { useFirebaseLogin } from "../hooks/useFirebaseLogin";
import VoiceRecognition from "../components/VoiceRecognition";
import VoiceToggle from "../components/VoiceToggle/VoiceToggle";
import { cleanEmailVoiceToText } from "../helpers/cleanEmailSpeech";
import { useHandleGoogleAuth } from "../hooks/useHandleGoogleAuth";

function cleanEmailSpeech(text) {
  return text
    .toLowerCase()
    .replace(/\s+at\s+/g, "@")
    .replace(/\s+dot\s+/g, ".")
    .replace(/\s+/g, "")
    .trim();
}


const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [voiceEnabled, setVoiceEnabled ] = useState(false);

  const { login } = useFirebaseLogin();
  const googleAuthHandler = useHandleGoogleAuth({ mode: "login", onSuccess: onLogin, setError });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const result = await login({ email, password });
      if (result) {
        onLogin(result.email);
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      setError("Failed to login");
    }
  };

  const handleGoogleLogin = async () => {
    const result = await googleAuthHandler();
    if (result) {
      onLogin(result.email);
    }
  };

  return (
    <AuthFormLayout title="Login">
      {error && <Alert variant="danger">{error}</Alert>}
      <div>
        <VoiceToggle
          voiceEnabled={voiceEnabled}
          setVoiceEnabled={setVoiceEnabled}
        />
      </div>
      <Form onSubmit={handleLogin}>
        <Form.Group controlId="formEmail" className="mb-3">
          <Form.Label>Email</Form.Label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            { voiceEnabled && (
              <VoiceRecognition
                onResult={(text) => {
                  const cleaned = cleanEmailVoiceToText(text);
                  setEmail(cleaned);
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            { voiceEnabled && (
            <VoiceRecognition
              onResult={(text) => {
                setPassword(text);
              }}
            />
            )}
          </div>
        </Form.Group>

        <Button type="submit" fullWidth size="medium">
          Login
        </Button>
      </Form>

      <GoogleAuthButton onClick={handleGoogleLogin} />

      <p className="mt-3 text-center">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </AuthFormLayout>
  );
};

export default Login;
