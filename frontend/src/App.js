import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { auth } from "./firebase";
import { useAuth } from "./context/AuthContext";

function App() {
  const { firebaseUser, loading } = useAuth();
  
  if (loading) return <div style={{ textAlign: "center", marginTop: "4rem" }}>Loading...</div>;

  return (
    <Router>
      <AppRoutes
        isLoggedIn={!!firebaseUser}
        currentUser={firebaseUser?.email || ""}
        onLogin={() => {}}
        onLogout={() => auth.signOut()}
      />
    </Router>
  );
}

export default App;
