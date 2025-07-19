import { useState } from "react";
import { Form, Alert } from "react-bootstrap";
import Button from "../../components/Button";
import { GoogleAuthButton } from "../../components/GoogleAuthButton";
import { Link } from "react-router-dom";
import AuthFormLayout from "../../components/AuthFormLayout";
import { useFirebaseLogin } from "../../hooks/useFirebaseLogin";
import { useHandleGoogleAuth } from "../../hooks/useHandleGoogleAuth";
import VoiceInputField from "../../components/VoiceInputField";
import { useVoiceRecognition } from "../../hooks/useVoiceRecognition";
import VoiceToggle from "../../components/VoiceToggle/VoiceToggle";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeField, setActiveField] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const { login } = useFirebaseLogin();
  const googleAuthHandler = useHandleGoogleAuth({ mode: "login", onSuccess: onLogin, setError });

  const handleVoiceResult = (transcript) => {
    if (activeField === "email") {
      setEmail(transcript);
    }
  };

  const { toggleListening } = useVoiceRecognition({
    onResult: handleVoiceResult,
  });

  const handleMicClick = (fieldKey) => {
    setActiveField(fieldKey);
    toggleListening();
  };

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
      <VoiceToggle voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
      <VoiceInputField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        controlId="formEmail"
        placeholder="Enter email"
        voiceEnabled={voiceEnabled}
        onMicClick={handleMicClick}
        fieldKey="email"
        showMic={true}
      />

      <Form.Group controlId="formPassword" className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </Form.Group>

      <Button type="submit" fullWidth size="medium">
        Login
      </Button>
      <GoogleAuthButton onClick={handleGoogleLogin} />
      <p className="mt-3 text-center">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </AuthFormLayout>
  );
};

export default Login;
