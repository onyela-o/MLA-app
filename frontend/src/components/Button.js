import React from "react";
import MuiButton from "@mui/material/Button";
import styled from "styled-components";

const Button = styled(({ outlined, type, size = "medium", ...rest }) => (
  <MuiButton
    variant={outlined ? "outlined" : "contained"}
    size={size}
    disableElevation
    {...rest}
    type={type}
  />
))`
  && {
    font-family: ${({ theme }) => theme.fonts?.base || "inherit"};
    font-weight: 500;
    text-transform: none;
    border-radius: 6px;
    box-shadow: none;

    // Base color styles
    color: ${({ outlined, theme }) =>
      outlined
        ? theme.colors.buttonText
        : theme.colors.buttonText}; // text for contained and outlined base
    background-color: ${({ outlined, theme }) =>
      outlined ? "transparent" : theme.colors.buttonBackground}; // transparent for outlined

    border: 1px solid
      ${({ theme, outlined }) => (outlined ? theme.colors.buttonText : "transparent")};

    // Hover styles
    &:hover {
      background-color: ${({ outlined, theme }) =>
        outlined ? theme.colors.buttonBackgroundHover : theme.colors.buttonBackgroundHover};

      color: ${({ outlined, theme }) =>
        outlined ? theme.colors.buttonTextHover : theme.colors.buttonTextHover};

      border-color: ${({ outlined, theme }) =>
        outlined ? theme.colors.buttonTextHover : "transparent"};
    }
  }
`;

export default Button;
