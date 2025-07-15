import React from "react";
import { renderWithTheme } from "../utils/renderWithTheme";
import { screen, waitFor } from "@testing-library/react";
import Statistics from "../../pages/statistics/Statistics";
import * as userStatsHook from "../../hooks/useUserStats";

describe("Statistics page", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  test("renders user statistics", async () => {
    jest.spyOn(userStatsHook, "useUserStats").mockReturnValue({
      fetchUserStats: jest.fn().mockResolvedValue({
        userStats: [
          { exerciseType: "Running", totalDuration: 60 },
          { exerciseType: "Cycling", totalDuration: 45 },
        ],
      }),
      userStats: [
        { exerciseType: "Running", totalDuration: 60 },
        { exerciseType: "Cycling", totalDuration: 45 },
      ],
      loading: false,
      error: null,
    });

    renderWithTheme(<Statistics currentUser="test_user" />);

    expect(await screen.findByText(/Running/i)).toBeInTheDocument();
    expect(screen.getByText(/60/i)).toBeInTheDocument();
    expect(screen.getByText(/Cycling/i)).toBeInTheDocument();
    expect(screen.getByText(/45/i)).toBeInTheDocument();
  });

  test("renders no data message when user has no stats", async () => {
    jest.spyOn(userStatsHook, "useUserStats").mockReturnValue({
      fetchUserStats: jest.fn().mockResolvedValue({ userStats: [] }),
      userStats: [],
      loading: false,
      error: null,
    });

    renderWithTheme(<Statistics currentUser="test_user" />);

    expect(await screen.findByText(/No data available/i)).toBeInTheDocument();
  });
});


