import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import Journal from "../../pages/journal/Journal";
import { request } from "graphql-request";
import moment from "moment";
import { renderWithTheme } from "../utils/renderWithTheme";
import { formatDateRange, startDate, endDate } from "../../consts/dateFormats";

jest.mock("graphql-request", () => ({
  request: jest.fn(),
  gql: (strings) => strings[0],
}));

describe("Journal component", () => {
  const mockUser = "testuser";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders title and dates", async () => {
    request.mockResolvedValueOnce({ weeklyUserStats: [] });

    renderWithTheme(<Journal currentUser={mockUser} />);

    expect(screen.getByText("Weekly Exercise Journal")).toBeInTheDocument();

    const start = moment().startOf("week").format(startDate);
    const end = moment().endOf("week").format(endDate);

    const expectedText = formatDateRange(start, end);

    expect(await screen.findByText(expectedText)).toBeInTheDocument();
  });

  test("renders exercise data from the backend", async () => {
    const mockStats = {
      weeklyUserStats: [
        { exerciseType: "Cycling", totalDuration: 60 },
        { exerciseType: "Running", totalDuration: 30 },
      ],
    };

    request.mockResolvedValueOnce(mockStats);

    renderWithTheme(<Journal currentUser={mockUser} />);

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

    const expectedText = formatDateRange(newStart, newEnd);

    expect(await screen.findByText(expectedText)).toBeInTheDocument();
  });

  test("navigates to the next week when the button is clicked", async () => {
    request.mockResolvedValue({ weeklyUserStats: [] });

    renderWithTheme(<Journal currentUser={mockUser} />);

    const nextButton = screen.getByText("Next →");

    fireEvent.click(nextButton);

    const newStart = moment().startOf("week").add(1, "weeks").format(startDate);
    const newEnd = moment().endOf("week").add(1, "weeks").format(endDate);
    const expectedText = formatDateRange(newStart, newEnd);

    expect(await screen.findByText(expectedText)).toBeInTheDocument();
  });
});
