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

    color: ${({ outlined, theme }) =>
      outlined ? theme.colors.text : theme.colors.buttonBackground};
    background-color: ${({ outlined, theme }) => (outlined ? "transparent" : theme.colors.text)};
    border: 1px solid ${({ theme }) => theme.colors.text};

    &:hover {
      background-color: ${({ outlined, theme }) =>
        outlined ? theme.colors.buttonBackground : theme.colors.primaryHover};
      color: #fff;
      border-color: ${({ theme }) => theme.colors.text};
    }
  }
`;

export default Button;
