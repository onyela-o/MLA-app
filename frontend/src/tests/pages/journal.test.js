import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import moment from "moment";
import Journal from "../../pages/journal/Journal";
import { renderWithTheme } from "../utils/renderWithTheme";
import { formatDateRange, startDate, endDate } from "../../consts/dateFormats";

describe("Journal component", () => {
  const mockUser = "testuser";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders title and dates", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue([]),
    });

    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(screen.getByText("Weekly Exercise Journal")).toBeInTheDocument();

    const start = moment().startOf("isoWeek").toDate();
    const end = moment().endOf("isoWeek").toDate();
    const expectedText = formatDateRange(start, end);

    expect(await screen.findByText(expectedText)).toBeInTheDocument();
  });

  test("renders exercise data from the backend", async () => {
    const mockExercises = [
      {
        _id: "1",
        username: mockUser,
        exerciseType: "Cycling",
        description: "",
        duration: 60,
        date: new Date().toISOString(),
      },
      {
        _id: "2",
        username: mockUser,
        exerciseType: "Running",
        description: "",
        duration: 30,
        date: new Date().toISOString(),
      },
    ];

    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue(mockExercises),
    });

    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(await screen.findByText("Cycling")).toBeInTheDocument();
    expect(await screen.findByText("60 mins")).toBeInTheDocument();
    expect(await screen.findByText("Running")).toBeInTheDocument();
    expect(await screen.findByText("30 mins")).toBeInTheDocument();
  });

  test("renders message when there is no data", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue([]),
    });

    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(
      await screen.findByText("No exercises found for this period.")
    ).toBeInTheDocument();
  });

  test("deals with fetch error (e.g., GraphQL failure)", async () => {
    jest.spyOn(console, "error").mockImplementation(() => {});

    global.fetch = jest.fn().mockRejectedValueOnce(new Error("GraphQL error"));

    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(
      await screen.findByText("No exercises found for this period.")
    ).toBeInTheDocument();

    console.error.mockRestore(); 
  });

  test("navigates to the previous week when the user clicks the button", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue([]),
    });

    renderWithTheme(<Journal currentUser={mockUser} />);

    const previousButton = screen.getByText("← Previous");
    fireEvent.click(previousButton);

    const newStart = moment().startOf("isoWeek").subtract(1, "weeks").toDate();
    const newEnd = moment().endOf("isoWeek").subtract(1, "weeks").toDate();
    const expectedText = formatDateRange(newStart, newEnd);

    expect(await screen.findByText(expectedText)).toBeInTheDocument();
  });

  test("navigates to the next week when the button is clicked", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue([]),
    });

    renderWithTheme(<Journal currentUser={mockUser} />);

    const nextButton = screen.getByText("Next →");
    fireEvent.click(nextButton);

    const newStart = moment().startOf("isoWeek").add(1, "weeks").toDate();
    const newEnd = moment().endOf("isoWeek").add(1, "weeks").toDate();
    const expectedText = formatDateRange(newStart, newEnd);

    expect(await screen.findByText(expectedText)).toBeInTheDocument();
  });
});
