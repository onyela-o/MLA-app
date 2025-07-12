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
import Layout from "./components/Layout/Layout";

function App() {
  // Firebase controls auth state
  const { user, loading } = useAuthState();

  // TODO: add a component to display while Firebase is checking
  if (loading) return null; 

  return (
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={theme}>
        <GlobalStyle />
        <Router>
          <Layout>
          <AppRoutes
            isLoggedIn={!!user}
            currentUser={user?.email || ""}
            onLogin={() => {}} 
            onLogout={() => auth.signOut()}
          />
          </Layout>
        </Router>
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
}

export default App;
