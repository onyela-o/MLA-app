import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { renderWithTheme } from "../utils/renderWithTheme";
import Statistics from "../../pages/statistics/Statistics";


jest.mock("firebase/app", () => ({
  initializeApp: jest.fn(),
}));

jest.mock("firebase/auth", () => ({
  getAuth: jest.fn(() => ({
    currentUser: null,
  })),
}));

jest.mock("firebase/analytics", () => ({
  getAnalytics: jest.fn(),
}));

jest.mock("../../hooks/useUserStats", () => ({
  useUserStats: () => ({
    fetchUserStats: jest.fn().mockResolvedValue({
      userStats: [
        { exerciseType: "Running", totalDuration: 60 },
        { exerciseType: "Cycling", totalDuration: 45 },
      ],
    }),
    loading: false,
    error: null,
  }),
}));

describe("Statistics page", () => {
  test("renders user statistics", async () => {
    renderWithTheme(<Statistics currentUser="test_user" />);

    expect(await screen.findByText(/Running/i)).toBeInTheDocument();
    expect(await screen.findByText(/60 min/i)).toBeInTheDocument();
    expect(await screen.findByText(/Cycling/i)).toBeInTheDocument();
    expect(await screen.findByText(/45 min/i)).toBeInTheDocument();
  });

  test("renders no data message when user has no stats", async () => {

    jest.doMock("../../hooks/useUserStats", () => ({
      useUserStats: () => ({
        fetchUserStats: jest.fn().mockResolvedValue({ userStats: [] }),
        loading: false,
        error: null,
      }),
    }));

    const { default: StatisticsEmpty } = await import("../../pages/statistics/Statistics");

    renderWithTheme(<StatisticsEmpty currentUser="test_user" />);

    expect(await screen.findByText(/No data available/i)).toBeInTheDocument();
  });
});



