import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "../../styles/theme";
import { BADGE_VALUES, BadgesContainer } from "../../pages/statistics/Badges";

test("renders BadgesContainer with correct message and badges", () => {
  const currentStreak = 85; // Example current streak
  render(
    <ThemeProvider theme={defaultTheme}>
      <BadgesContainer currentStreak={currentStreak} />
    </ThemeProvider>
  );

  // Check if the message is rendered correctly
  expect(screen.getByText(/You've worked out 85 days in a row/)).toBeInTheDocument();

  // Check if the mascot image is rendered
  expect(
    screen.getByAltText("A purple mascot lifting weights with the words 'You can do it!' below")
  ).toBeInTheDocument();

  // Check if the correct number of badges are rendered
  const badges = screen.getAllByTestId("badge-circle");
  expect(badges.length).toBe(8); // Should match the length of BADGE_VALUES

  // Check if individual badge numbers are displayed correctly
  badges.forEach((badge, index) => {
    expect(badge).toHaveTextContent(BADGE_VALUES[index]);
  });
});
