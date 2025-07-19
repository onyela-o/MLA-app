import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "../../../src/styles/theme";

jest.mock("react-chartjs-2", () => ({
  Doughnut: () => <div data-testid="mock-doughnut">Mock Doughnut Chart</div>,
}));

import DoughnutChart from "./../../components/doughnutChart/DoughnutChart";

test("renders doughnut chart", () => {
  render(
    <ThemeProvider theme={defaultTheme}>
      <DoughnutChart data={[{ label: "Swimming", value: 45 }]} />
    </ThemeProvider>
  );
  expect(screen.getByTestId("mock-doughnut")).toBeInTheDocument();
});
