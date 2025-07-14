import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import {
  FloatingContainer,
  ContrastContainer,
  ZoomButton,
  ZoomText,
  ToggleButton,
} from "./Layout.styles";
import { useHighContrastMode } from "../../hooks/useHighContrastMode";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

import { defaultTheme, contrastTheme } from "../../styles/theme";
import { makeMuiTheme } from "../../styles/muiTheme";
import { GlobalStyle } from "../../styles/GlobalStyle";

export default function Layout({ children }) {
  // Zoom controls
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    document.documentElement.style.fontSize = `${zoom * 16}px`;
  }, [zoom]);

  // High-contrast toggle
  const { isHighContrast, toggleHighContrast } = useHighContrastMode();
  const activeTheme = isHighContrast ? contrastTheme : defaultTheme;
  const muiBuiltTheme = makeMuiTheme(activeTheme.colors);

  return (
    <MuiThemeProvider theme={muiBuiltTheme}>
      <StyledThemeProvider theme={activeTheme}>
        <GlobalStyle />

        <FloatingContainer>
          <ZoomButton onClick={() => setZoom((z) => z + 0.1)}>a+</ZoomButton>
          <ZoomButton onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}>a–</ZoomButton>
          <ZoomText>{Math.round(zoom * 100)}%</ZoomText>
        </FloatingContainer>

        <ContrastContainer>
          <ToggleButton onClick={toggleHighContrast}>
            {isHighContrast ? "High Contrast: On" : "High Contrast: Off"}
          </ToggleButton>
        </ContrastContainer>

        <Outlet />
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
}
