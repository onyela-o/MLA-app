import { createTheme } from "@mui/material/styles";

export const makeMuiTheme = (theme = {}) => {
  const colors = theme.colors || {};
  const fonts = theme.fonts || {};

  return createTheme({
    palette: {
      primary: {
        main: colors.primary || "#6A1B9A",
        contrastText: colors.text || "#ffffff",
      },
      background: {
        default: colors.background || "#fafafa",
        paper: colors.surface || "#ffffff",
      },
    },
    typography: {
      fontFamily: fonts.base || "'Lexend', 'Arial', sans-serif'",
    },
  });
};
