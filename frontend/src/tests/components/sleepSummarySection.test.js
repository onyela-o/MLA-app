import React from "react";
import SleepSummarySection from "../../pages/fitbit/SleepSummarySection";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "../../styles/theme";

const fullWeekSleepData = [
  {
    dateOfSleep: "2025-07-12",
    duration: 32160000,
    startTime: "2025-07-11T23:10:00.000",
    endTime: "2025-07-12T08:06:00.000",
  },
  {
    dateOfSleep: "2025-07-13",
    duration: 29700000,
    startTime: "2025-07-12T21:55:00.000",
    endTime: "2025-07-13T06:10:00.000",
  },
  {
    dateOfSleep: "2025-07-14",
    duration: 30780000,
    startTime: "2025-07-13T22:20:00.000",
    endTime: "2025-07-14T06:53:00.000",
  },
  {
    dateOfSleep: "2025-07-15",
    duration: 30780000,
    startTime: "2025-07-14T22:20:00.000",
    endTime: "2025-07-15T06:53:00.000",
  },
];

describe("SleepSummarySection - no sleep logged last night", () => {
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2025-07-17T10:00:00.000Z")); // Mock today as 17 July 2025
  });

  afterAll(() => {
    jest.useRealTimers(); // Restore real time after tests
  });

  test("should render Sleep Summary Section with no data message when sleep data for last night is missing", () => {
    render(
      <ThemeProvider theme={defaultTheme}>
        <SleepSummarySection sleepData={fullWeekSleepData} />
      </ThemeProvider>
    );

    expect(screen.getByText(/💤 Sleep Summary/i)).toBeInTheDocument();
    expect(screen.getByText(/Last Night’s Sleep/i)).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("You didn't log any sleep last night"))
    ).toBeInTheDocument();
  });
});

describe("SleepSummarySection when sleep was logged last night", () => {
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2025-07-16T10:00:00.000Z")); // Mock today as 16 July 2025
  });

  afterAll(() => {
    jest.useRealTimers(); // Restore real time after tests
  });

  test("should render Sleep Summary Section with no data message when sleep data for last night is present", () => {
    render(
      <ThemeProvider theme={defaultTheme}>
        <SleepSummarySection sleepData={fullWeekSleepData} />
      </ThemeProvider>
    );
    expect(screen.getByText(/💤 Sleep Summary/i)).toBeInTheDocument();
    expect(screen.getByText(/Last Night’s Sleep/i)).toBeInTheDocument();
    expect(screen.getByText(/Start:/i)).toBeInTheDocument();
    expect(screen.getByText(/End:/i)).toBeInTheDocument();
    expect(screen.getByText(/Average Duration:/i)).toBeInTheDocument();
  });
});

const emptySleepData = [];

describe("SleepSummarySection with empty sleep data", () => {
  test("should render Sleep Summary Section with no data message", () => {
    render(
      <ThemeProvider theme={defaultTheme}>
        <SleepSummarySection sleepData={emptySleepData} />
      </ThemeProvider>
    );

    expect(screen.getByText(/💤 Sleep Summary/i)).toBeInTheDocument();
    expect(screen.getByText(/Last Night’s Sleep/i)).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("You didn't log any sleep last night"))
    ).toBeInTheDocument();
    expect(screen.getByText(/Weekly Sleep Average/i)).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("You haven't logged any sleep all week"))
    ).toBeInTheDocument();
  });
});
