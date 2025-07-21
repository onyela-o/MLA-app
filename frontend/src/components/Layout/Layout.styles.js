import styled from "styled-components";

export const FloatingContainer = styled.div`
  position: fixed;
  top: 80px;
  right: 16px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(4px);
  border-radius: 8px;
  padding: 8px 12px;
  display: flex;
  gap: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 9999;
`;

export const ContrastContainer = styled(FloatingContainer)`
  top: 140px;
`;

export const ModeContainer = styled(FloatingContainer)`
  top: 200px;
`;
export const ZoomButton = styled.button`
  background: #b57edc;
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.2s ease;

  &:hover {
    background: #a261c9;
  }
`;

export const ZoomText = styled.span`
  font-size: 0.9rem;
  color: #333;
`;

export const HighContrastToggleButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  border: none;
  border-radius: 3px;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
  cursor: pointer;
`;
