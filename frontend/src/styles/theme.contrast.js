import { defaultTheme } from "./theme.default";
export const contrastTheme = {
  ...defaultTheme,
  colors: {
    primary: "#0072B2", // blue
    primaryHover: "#005A9C",
    background: "#FFFFFF",
    cardBackground: "#FFFFFF",
    surface: "#F7F7F7",
    text: "#000000",
    success: "#009E73", // teal
    muted: "#666666",
    coral: "#E69F00", // mustard
    peach: "#F0E442", // pale yellow
    lavender: "#56B4E9", // sky blue
    chartBar: "#D55E00", // brick red
    chartPalette: [
      "#E69F00",
      "#56B4E9",
      "#009E73",
      "#F0E442",
      "#0072B2",
      "#D55E00",
      "#CC79A7",
      "#000000",
    ],
    selectedExercise: "#F4EEFB	",
  },
};
