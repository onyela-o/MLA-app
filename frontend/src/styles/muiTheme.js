import { createTheme } from "@mui/material/styles";

export const makeMuiTheme = (colors = {}) => {
  return createTheme({
    palette: {
      primary: {
        main: colors.primary ?? "#1976d2",
        contrastText: colors.text ?? "#ffffff",
      },
      background: {
        default: colors.background ?? "#f5f5f5",
        paper: colors.surface ?? "#ffffff",
      },
    },
    typography: {
      fontFamily: colors.fonts?.base ?? '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  });
};
