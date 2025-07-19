import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "../../styles/theme";

jest.mock("react-chartjs-2", () => ({
  Doughnut: () => <div data-testid="mock-doughnut">Mock Doughnut Chart</div>,
}));

import DoughnutChart from "../../components/doughnutChart/DoughnutChart";

const mockData = [{ exerciseType: "Pilates", totalDuration: 30 }];

test("renders doughnut chart with title", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <DoughnutChart data={mockData} />
    </ThemeProvider>
  );
  expect(screen.getByText(/Overall Exercise Distribution/i)).toBeInTheDocument();
  expect(screen.getByTestId("mock-doughnut")).toBeInTheDocument();
});
