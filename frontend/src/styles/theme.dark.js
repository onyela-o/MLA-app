import { defaultTheme } from "./theme.default";

export const darkTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    primary: "#F54996",
    primaryHover: "#D12978",
    background: "#0A0A23",
    cardBackground: "#2E1F57",
    surface: "#1B1464",
    text: "#FFFFFF",
    buttonBackground: "#D773A2", // Lighter pink
    buttonText: "#0A0A23", // Dark text
    buttonBackgroundHover: "#C35F90", // Slightly darker than base
    buttonTextHover: "#0A0A23", // Keeps contrast on hover
    success: "#4CAF50",
    muted: "#8A8AFF",
    coral: "#ff3d6a",
    peach: "#ff8230",
    lavender: "#4B338A",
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

    // Dark mode badge colors:
    badgeStar: [
      "#F9D976", // Warm Gold (more glowing yellow)
      "#7BAAF7", // Soft Blue with more contrast
      "#56C1C1", // Teal, brighter
      "#FFEC94", // Light Lemon
      "#7CD89C", // Mint green, vivid
      "#F49797", // Warm blush
      "#A6B0E9", // Periwinkle blue
      "#F5A8C3", // Soft pink
    ],
    badgeCircle: [
      "#E4736D", // Coral, deeper for dark bg
      "#938DE8", // Lilac with more saturation
      "#4AB5BD", // Bright Teal, vivid
      "#FFDA77", // Butter yellow, warm
      "#6FC279", // Soft green, medium bright
      "#D86F6F", // Rose pink, richer
      "#8A92F7", // Blue tint, glowing
      "#E082BA", // Petal pink, vibrant
    ],
    badgeLockedStar: "#5E5E5E", // Darker grey (less bright)
    badgeLockedCircle: "#222222", // Dark grey near black
  },
  fonts: { base: "'Lexend', 'Arial', sans-serif" },
  spacing: { xs: "4px", sm: "10px", md: "20px", lg: "40px" },
  borderRadius: "5px",
};
