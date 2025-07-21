import { defaultTheme } from "./theme.default";

export const contrastTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors, // ensure fallback to any missing keys
    primary: "#0072B2", // blue
    primaryHover: "#005A9C",
    background: "#FFFFFF",
    cardBackground: "#FFFFFF",
    surface: "#F7F7F7",
    text: "#000000",
    buttonBackground: "#E69F00", // mustard
    buttonText: "#000000", // black
    buttonBackgroundHover: "#C28800", // darker mustard
    buttonTextHover: "#000000", // black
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
    badgeStar: [
      "#FFF8E7", // Very light cream
      "#D6D9FF", // Pale blue
      "#C0FCFF", // Light cyan
      "#FFF9B1", // Pale butter
      "#D4F7D9", // Pale green
      "#FFDDDD", // Pale rose
      "#E6EBFF", // Very light blue
      "#FFD9F1", // Light pink
    ],
    badgeCircle: [
      "#A66E00", // Darker Peach (high contrast)
      "#27418F", // Dark Blue
      "#207B8C", // Dark Teal
      "#CCA64F", // Darker Yellow
      "#2B703E", // Dark Green
      "#A33939", // Deep Rose
      "#3449A9", // Strong Blue
      "#A6407D", // Magenta
    ],
    badgeLockedCircle: "#FFF", // White background for locked
    badgeLockedStar: "#ABABAB", // Grey star for locked
    selectedExercise: "#F4EEFB",
  },
};
