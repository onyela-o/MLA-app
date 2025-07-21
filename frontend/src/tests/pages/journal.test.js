import React from "react";
import { renderWithTheme } from "../utils/renderWithTheme";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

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
      },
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

// At the top of the file, outside your describe block:
const mockDeleteExercise = jest.fn();

jest.mock("../../hooks/useExerciseEntries", () => ({
  useExerciseEntries: () => ({
    exercises: [
      {
        _id: 1,
        username: "test_user",
        exerciseType: "Cycling",
        duration: 60,
        date: "2025-07-01",
        isEditing: false,
      },
      {
        _id: 2,
        username: "test_user",
        exerciseType: "Running",
        duration: 30,
        date: "2025-07-02",
        isEditing: false,
      },
    ],
    toggleEdit: jest.fn(),
    updateField: jest.fn(),
    deleteExercise: mockDeleteExercise, // Mock the deleteExercise function
    save: jest.fn(),
    fetchLoading: false,
    fetchError: null,
    updateLoading: false,
    updateError: null,
  }),
}));

jest.mock("../../hooks/useJournalDateRange", () => ({
  useJournalDateRange: () => ({
    startDate: new Date("2025-07-01"),
    endDate: new Date("2025-07-07"),
    goToPreviousWeek: jest.fn(),
    goToNextWeek: jest.fn(),
  }),
}));

const mockUser = "test_user";

describe("Journal component", () => {
  test("renders exercise data from the backend", async () => {
    const { default: Journal } = await import("../../pages/journal/Journal");
    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(await screen.findByText("Cycling")).toBeInTheDocument();
    expect(await screen.findByText("60 mins")).toBeInTheDocument();
    expect(await screen.findByText("Running")).toBeInTheDocument();
    expect(await screen.findByText("30 mins")).toBeInTheDocument();
  });

  test("allows user to delete an exercise", async () => {
    const { default: Journal } = await import("../../pages/journal/Journal");
    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(await screen.findByText("Cycling")).toBeInTheDocument();
    expect(await screen.findByText("Running")).toBeInTheDocument();

    window.confirm = jest.fn(() => true);

    const deleteButtons = await screen.findAllByRole("button", { name: /delete/i });
    await userEvent.click(deleteButtons[1]);

    expect(window.confirm).toHaveBeenCalledWith("Are you sure you want to delete this exercise?");

    const { useExerciseEntries } = require("../../hooks/useExerciseEntries");
    expect(mockDeleteExercise).toHaveBeenCalledWith(2);
  });
});
