import React, { useState, useEffect } from "react";
import { FloatingContainer, ZoomButton, ZoomText } from "./Layout.styles";

export default function Layout({ children }) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    document.documentElement.style.fontSize = `${zoom * 16}px`;
  }, [zoom]);

  return (
    <div style={{ position: "relative" }}>
      <FloatingContainer>
        <ZoomButton onClick={() => setZoom(zoom + 0.1)}>a+</ZoomButton>
        <ZoomButton onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}>
          a–
        </ZoomButton>
        <ZoomText>{Math.round(zoom * 100)}%</ZoomText>
      </FloatingContainer>
      {children}
    </div>
  );
}





