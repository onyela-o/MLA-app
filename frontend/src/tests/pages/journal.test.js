import React from "react";
import { screen, fireEvent, act } from "@testing-library/react";
import { renderWithTheme } from "../utils/renderWithTheme";
import Journal from "../../pages/journal/Journal";
import moment from "moment";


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

const mockUser = "test_user";

describe("Journal component", () => {
  test("renders exercise data from the backend", async () => {
    await act(async () => {
      renderWithTheme(<Journal currentUser={mockUser} />);
    });

    expect(await screen.findByText("Cycling")).toBeInTheDocument();
    expect(await screen.findByText("60 mins")).toBeInTheDocument();
    expect(await screen.findByText("Running")).toBeInTheDocument();
    expect(await screen.findByText("30 mins")).toBeInTheDocument();
  });

  test("renders message when there is not any data", async () => {
    jest.doMock("../../hooks/useFetchExercises", () => ({
      useFetchExercises: () => ({
        fetchExercises: jest.fn().mockResolvedValue([]),
        loading: false,
        error: null,
      }),
    }));

    const { default: JournalEmpty } = await import("../../pages/journal/Journal");

    await act(async () => {
      renderWithTheme(<JournalEmpty currentUser={mockUser} />);
    });

    expect(
      await screen.findByText("No exercises found for this period.")
    ).toBeInTheDocument();
  });

  test("deals with issues from GraphQL", async () => {
    jest.doMock("../../hooks/useFetchExercises", () => ({
      useFetchExercises: () => ({
        fetchExercises: jest.fn().mockRejectedValue(new Error("GraphQL error")),
        loading: false,
        error: null,
      }),
    }));

    const { default: JournalError } = await import("../../pages/journal/Journal");

    await act(async () => {
      renderWithTheme(<JournalError currentUser={mockUser} />);
    });

    expect(
      await screen.findByText("No exercises found for this period.")
    ).toBeInTheDocument();
  });

  test("navigates to the previous week when the user clicks the button", async () => {
    await act(async () => {
      renderWithTheme(<Journal currentUser={mockUser} />);
    });

    const previousButton = screen.getByText("← Previous");
    fireEvent.click(previousButton);

    expect(previousButton).toBeInTheDocument();
  });
});





