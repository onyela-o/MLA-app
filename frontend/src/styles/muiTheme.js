import { createTheme } from "@mui/material/styles";

export const makeMuiTheme = (colors) =>
  createTheme({
    palette: {
      primary: {
        main: colors.primary,
        contrastText: colors.text,
      },
      background: {
        default: colors.background,
        paper: colors.surface,
      },
    },
    typography: {
      fontFamily: colors.fonts?.base,
    },
  });
