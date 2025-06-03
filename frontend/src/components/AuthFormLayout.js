import React from "react";
import { Container, Card } from "react-bootstrap";

const AuthFormLayout = ({ title, children }) => {
  return (
    <Container
      fluid="sm"
      className="d-flex flex-column align-items-center justify-content-center"
      style={{ minHeight: "100vh", padding: "40px 20px" }}
    >
      <Card style={{ maxWidth: "400px", width: "100%", padding: "30px" }}>
        <h3 className="mb-4 text-center">{title}</h3>
        {children}
      </Card>
    </Container>
  );
};

export default AuthFormLayout;
