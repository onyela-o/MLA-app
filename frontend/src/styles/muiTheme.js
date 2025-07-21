import { createTheme } from "@mui/material/styles";
import { deepmerge } from "@mui/utils";

export const makeMuiTheme = (theme) => {
  const base = createTheme();

  return createTheme(
    deepmerge(base, {
      palette: {
        primary: {
          main: theme.colors.primary,
          contrastText: theme.colors.text,
        },
        background: {
          default: theme.colors.background,
          paper: theme.colors.surface,
        },
        text: {
          primary: theme.colors.text,
        },
      },
      typography: {
        fontFamily: theme.fonts?.base || "'Lexend', 'Arial', sans-serif'",
      },
    })
  );
};
