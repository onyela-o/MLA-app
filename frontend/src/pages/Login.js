import { useState } from "react";
import { Form, Alert } from "react-bootstrap";
import Button from "../components/Button";
import { Link } from "react-router-dom";
import AuthFormLayout from "../components/AuthFormLayout";
import { useFirebaseLogin } from "../hooks/useFirebaseLogin";
import { useGoogleLogin } from "../hooks/useGoogleLogin";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useFirebaseLogin();
  const { login: googleLogin } = useGoogleLogin()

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
    setError("");

    try {
      const result = await googleLogin();
      if (result) {
        onLogin(result.email);
      } else {
        setError("Google login failed");
      }
    } catch (err) {
      setError("Google login failed");
    }
  };

  return (
    <AuthFormLayout title="Login">
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleLogin}>
        <Form.Group controlId="formEmail" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>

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
      </Form>

      <Button
        onClick={handleGoogleLogin}
        fullWidth
        size="medium"
        variant="outline"
        className="mt-3"
      >
        Continue with Google
      </Button>

      <p className="mt-3 text-center">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </AuthFormLayout>
  );
};

export default Login;
