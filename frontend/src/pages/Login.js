import { useState } from "react";
import { Form, Alert } from "react-bootstrap";
import Button from "../components/Button";
import { Link } from "react-router-dom";
import AuthFormLayout from "../components/AuthFormLayout";
import { useLogin } from "../hooks/useLogin";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useLogin();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await login({ username, password });

      if (data) {
        onLogin(username);
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      setError("Failed to login");
    }
  };

  return (
    <AuthFormLayout title="Login">
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleLogin}>
        <Form.Group controlId="formUsername" className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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

      <p className="mt-3 text-center">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </AuthFormLayout>
  );
};

export default Login;
