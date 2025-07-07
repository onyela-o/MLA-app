import React from "react";
import { screen } from "@testing-library/react";
import { renderWithTheme } from "../utils/renderWithTheme";
import Journal from "../../pages/journal/Journal";

jest.mock("../../hooks/useFetchExercises", () => ({
  useFetchExercises: () => ({
    fetchExercises: jest.fn().mockResolvedValue([
      {
        _id: 1,
        username: "test_user",
        exerciseType: "Cycling",
        duration: 60,
        date: "2025-07-01",
      },
      {
        _id: 2,
        username: "test_user",
        exerciseType: "Running",
        duration: 30,
        date: "2025-07-02",
      }
    ]),
    loading: false,
    error: null,
  }),
}));

jest.mock("../../hooks/useUpdateExercise", () => ({
  useUpdateExercise: () => ({
    updateExercise: jest.fn().mockResolvedValue(true),
    loading: false,
    error: null,
  }),
}));

describe("Journal component", () => {
  test("renders exercise data from the backend", async () => {
    renderWithTheme(<Journal currentUser="test_user" />);

    expect(await screen.findByText("Cycling")).toBeInTheDocument();
    expect(await screen.findByText("60 mins")).toBeInTheDocument();
    expect(await screen.findByText("Running")).toBeInTheDocument();
    expect(await screen.findByText("30 mins")).toBeInTheDocument();
  });

  test("renders message when there is not any data", async () => {
    request.mockResolvedValueOnce({ weeklyUserStats: [] });

    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(
      await screen.findByText("No exercises found for this period.")
    ).toBeInTheDocument();
  });

  test("deals with issues from GraphQL", async () => {
    request.mockRejectedValueOnce(new Error("GraphQL error"));

    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(
      await screen.findByText("No exercises found for this period.")
    ).toBeInTheDocument();
  });

  test("navigates to the previous week when the user clicks the button", async () => {
    request.mockResolvedValue({ weeklyUserStats: [] });

    renderWithTheme(<Journal currentUser={mockUser} />);

    const previousButton = screen.getByText("← Previous");

    fireEvent.click(previousButton);

    const newStart = moment()
      .startOf("week")
      .subtract(1, "weeks")
      .format(startDate);
    const newEnd = moment().endOf("week").subtract(1, "weeks").format(endDate);

    const { default: JournalEmpty } = await import("../../pages/journal/Journal");

    renderWithTheme(<JournalEmpty currentUser="test_user" />);

    expect(
      await screen.findByText(/No exercises found for this period/i)
    ).toBeInTheDocument();
  });
});



