import { createTheme } from "@mui/material/styles";

export const makeMuiTheme = (theme = {}) => {
  const colors = theme.colors || {};
  const fonts = theme.fonts || {};

  return createTheme({
    palette: {
      primary: {
        main: theme.colors.primary,
        contrastText: theme.colors.text,
      },
      background: {
        default: theme.colors.background,
        paper: theme.colors.surface,
      },
    },
    typography: {
      fontFamily: theme.fonts.base || "'Lexend', 'Arial', sans-serif'",
    },
  });
};
