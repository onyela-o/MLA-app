import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { auth } from "./firebase";
import { useAuthState } from "./hooks/useAuthState";

function App() {
  const { user, loading } = useAuthState();
  if (loading) return null;

  return (
    <Router>
      <AppRoutes
        isLoggedIn={!!user}
        currentUser={user?.email || ""}
        onLogin={() => {}}
        onLogout={() => auth.signOut()}
      />
    </Router>
  );
}

export default App;
