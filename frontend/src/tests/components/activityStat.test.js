import React from "react";
import { ActivityStat } from "../../pages/fitbit/FitBitCardComponents";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "../../styles/theme";
import { te } from "date-fns/locale";

const mockStatLabel = "Test Stat";
const mockStatValue = "100";
const zeroStatValue = 0;
const emptyStatValue = null;

test("renders ActivityStat with label and value", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <ActivityStat statLabel={mockStatLabel} statValue={mockStatValue} />
    </ThemeProvider>
  );

  expect(screen.getByText(mockStatLabel)).toBeInTheDocument();
  expect(screen.getByText(mockStatValue)).toBeInTheDocument();
});

test("renders ActivityStat with 'No data logged' when value is null", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <ActivityStat statLabel={mockStatLabel} statValue={emptyStatValue} />
    </ThemeProvider>
  );

  expect(screen.getByText(mockStatLabel)).toBeInTheDocument();
  expect(screen.getByText("No data logged")).toBeInTheDocument();
});

test("renders ActivityStat with 0 when value is zero", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <ActivityStat statLabel={mockStatLabel} statValue={zeroStatValue} />
    </ThemeProvider>
  );

  expect(screen.getByText(mockStatLabel)).toBeInTheDocument();
  expect(screen.getByText(0)).toBeInTheDocument();
});
