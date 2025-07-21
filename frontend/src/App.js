import React, { useMemo } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { auth } from "./firebase";
import { useAuth } from "./context/AuthContext";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { makeMuiTheme } from "./styles/muiTheme";
import { defaultTheme } from "./styles/theme";

function App() {
  const { firebaseUser, loading } = useAuth();
  const muiTheme = useMemo(() => makeMuiTheme(defaultTheme), []);

  if (loading) return <div style={{ textAlign: "center", marginTop: "4rem" }}>Loading...</div>;

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Router>
        <AppRoutes
          isLoggedIn={!!firebaseUser}
          currentUser={firebaseUser?.email || ""}
          onLogin={() => {}}
          onLogout={() => auth.signOut()}
        />
      </Router>
    </ThemeProvider>
  );
}

export default App;
