import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { GlobalStyle } from "./styles/GlobalStyle";
import { theme } from "./styles/theme";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { muiTheme } from "./styles/muiTheme";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState("");

  return (
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={theme}>
        <GlobalStyle />
        <Router>
          <AppRoutes
            isLoggedIn={isLoggedIn}
            currentUser={currentUser}
            onLogin={(username) => {
              setIsLoggedIn(true);
              setCurrentUser(username);
            }}
            onLogout={() => {
              setIsLoggedIn(false);
              setCurrentUser("");
            }}
          />
        </Router>
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
}

export default App;
