import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import {
  FloatingContainer,
  ContrastContainer,
  ZoomButton,
  ZoomText,
  ModeContainer,
  HighContrastToggleButton,
} from "./Layout.styles";
import { useHighContrastMode } from "../../hooks/useHighContrastMode";
import useDarkMode from "../../hooks/useDarkMode";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import { defaultTheme, contrastTheme, darkTheme } from "../../styles/theme";
import { makeMuiTheme } from "../../styles/muiTheme";

import { GlobalStyle } from "../../styles/GlobalStyle";

export default function Layout() {
  // Zoom controls
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    document.documentElement.style.fontSize = `${zoom * 16}px`;
  }, [zoom]);

  // High contrast
  const { isHighContrast, toggleHighContrast } = useHighContrastMode();

  // Dark mode
  const { isDarkMode, setDarkMode } = useDarkMode();

  // When high contrast is on, mode is null (no selection),
  // otherwise reflect the dark/light mode
  const mode = isHighContrast ? null : isDarkMode ? "dark" : "light";

  // Determine active theme based on high contrast and dark mode
  const activeTheme = isHighContrast ? contrastTheme : isDarkMode ? darkTheme : defaultTheme;
  const muiBuiltTheme = makeMuiTheme(activeTheme);

  return (
    <MuiThemeProvider theme={muiBuiltTheme}>
      <StyledThemeProvider theme={activeTheme}>
        <GlobalStyle />

        {/* Dark/Light Mode Toggle */}
        {mode && (
          <ModeContainer>
            <ToggleButtonGroup
              value={mode}
              exclusive
              onChange={(event, newMode) => {
                if (newMode) {
                  setDarkMode(newMode === "dark");
                }
              }}
              size="small"
              disabled={isHighContrast}
            >
              <ToggleButton value="light">
                <LightModeIcon />
              </ToggleButton>
              <ToggleButton value="dark">
                <DarkModeIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </ModeContainer>
        )}
        {/* Zoom Controls */}
        <FloatingContainer>
          <ZoomButton onClick={() => setZoom((z) => z + 0.1)}>a+</ZoomButton>
          <ZoomButton onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}>a–</ZoomButton>
          <ZoomText>{Math.round(zoom * 100)}%</ZoomText>
        </FloatingContainer>

        {/* High Contrast Toggle */}
        <ContrastContainer>
          <HighContrastToggleButton onClick={toggleHighContrast}>
            {isHighContrast ? "High Contrast: On" : "High Contrast: Off"}
          </HighContrastToggleButton>
        </ContrastContainer>

        <Outlet />
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
}
