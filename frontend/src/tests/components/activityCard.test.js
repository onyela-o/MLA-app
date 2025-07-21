import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "../../styles/theme";
import { ActivitySummaryCard } from "../../pages/fitbit/ActivitySummarySection";
import { SportsScore } from "@mui/icons-material";

const emptyData = {};
test("should render an Activity Summary Card with the no data message when there is no data", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <ActivitySummaryCard
        data={emptyData}
        title="Test Summary"
        noDataMessage="There is no data"
        icon={SportsScore}
      />
    </ThemeProvider>
  );
  expect(screen.getByText(/Test Summary/i)).toBeInTheDocument();
  expect(screen.getByText(/There is no data/i)).toBeInTheDocument();
  expect(screen.queryByText(/Active Minutes/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Floors/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Steps/i)).not.toBeInTheDocument();
});

const completeData = {
  activeMinutes: 30,
  floors: 5,
  steps: 8000,
};

test("should render an Activity Summary Card with complete data", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <ActivitySummaryCard
        data={completeData}
        title="Test Summary"
        noDataMessage="There is no data"
        icon={SportsScore}
      />
    </ThemeProvider>
  );
  expect(screen.getByText(/Test Summary/i)).toBeInTheDocument();
  expect(screen.getByText(/Active Minutes/i)).toBeInTheDocument();
  expect(screen.getByText(/30 mins/i)).toBeInTheDocument();
  expect(screen.getByText(/Floors/i)).toBeInTheDocument();
  expect(screen.getByText(/5/i)).toBeInTheDocument();
  expect(screen.getByText(/Steps/i)).toBeInTheDocument();
  expect(screen.getByText(/8000/i)).toBeInTheDocument();
  expect(screen.queryByText(/There is no data/i)).not.toBeInTheDocument();
});

test("should render an Activity Summary Card with no active minutes", () => {
  const dataWithNoActiveMinutes = {
    floors: 3,
    steps: 5000,
  };

  render(
    <ThemeProvider theme={defaultTheme}>
      <ActivitySummaryCard
        data={dataWithNoActiveMinutes}
        title="Test Summary"
        noDataMessage="There is no data"
        icon={SportsScore}
      />
    </ThemeProvider>
  );

  expect(screen.getByText(/Test Summary/i)).toBeInTheDocument();
  expect(screen.getByText(/Active Minutes/i)).toBeInTheDocument();
  expect(screen.getByText(/No data logged/i)).toBeInTheDocument();
  expect(screen.getByText(/Floors/i)).toBeInTheDocument();
  expect(screen.getByText(/3/i)).toBeInTheDocument();
  expect(screen.getByText(/Steps/i)).toBeInTheDocument();
  expect(screen.getByText(/5000/i)).toBeInTheDocument();
  expect(screen.queryByText(/There is no data/i)).not.toBeInTheDocument();
});
