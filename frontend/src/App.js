import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { GlobalStyle } from "./styles/GlobalStyle";
import { theme } from "./styles/theme";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { muiTheme } from "./styles/muiTheme";

import { auth } from "./firebase";
import { useAuthState } from "./hooks/useAuthState";
import { useValidatedAuth } from "./hooks/useValidatedAuth";

function App() {
  const { user, loading } = useValidatedAuth();

  if (loading) return <div style={{ textAlign: "center", marginTop: "4rem" }}>Loading...</div>;

  return (
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={theme}>
        <GlobalStyle />
        <Router>
          <AppRoutes
            isLoggedIn={!!user}
            currentUser={user?.email || ""}
            onLogin={() => {}}
            onLogout={() => auth.signOut()}
          />
        </Router>
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
}

export default App;
