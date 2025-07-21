import React, { useMemo } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { auth } from "./firebase";
import { useAuthState } from "./hooks/useAuthState";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { makeMuiTheme } from "./styles/muiTheme";
import { defaultTheme } from "./styles/theme";

function App() {
  const { user, loading } = useAuthState();
  const muiTheme = useMemo(() => makeMuiTheme(defaultTheme), []);

  if (loading) return <div style={{ textAlign: "center", marginTop: "4rem" }}>Loading...</div>;

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Router>
        <AppRoutes
          isLoggedIn={!!user}
          currentUser={user?.email || ""}
          onLogin={() => {}}
          onLogout={() => auth.signOut()}
        />
      </Router>
    </ThemeProvider>
  );
}

export default App;
