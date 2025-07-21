import { defaultTheme } from "./theme.default";

export const darkTheme = {
  ...defaultTheme,
  colors: {
    primary: "#F54996",
    primaryHover: "#D12978",
    background: "#0A0A23",
    cardBackground: "#2E1F57",
    surface: "#1B1464",
    text: "#FFFFFF",
    buttonBackground: "#D773A2", // Lighter pink
    success: "#4CAF50",
    muted: "#8A8AFF",
    coral: "#ff3d6a", // Darker pink
    peach: "#ff8230", // Darker peach
    lavender: "#4B338A", // Darker purple
    chartBar: "#8A2BE2",
    chartPalette: [
      "#FF007F",
      "#FF3399",
      "#6A0DAD",
      "#4B0082",
      "#8A2BE2",
      "#D10056",
      "#00CED1",
      "#6960EC",
      "#551A8B",
    ],
  },
  fonts: { base: "'Lexend', 'Arial', sans-serif" },
  spacing: { xs: "4px", sm: "10px", md: "20px", lg: "40px" },
  borderRadius: "5px",
};
