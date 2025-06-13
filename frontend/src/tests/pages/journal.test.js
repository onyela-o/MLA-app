import MockAdapter from "axios-mock-adapter";
import axios from "axios";
import React from "react"
import Journal from "../../pages/journal/Journal";
import { renderWithTheme } from "../utils/renderWithTheme";
import { screen, waitFor } from "@testing-library/react";

describe("Journal component", () => {
  const mockUser = { username: "john_doe" };
  let mock;

  beforeEach(() => {
    mock = new MockAdapter(axios); 
  });

  afterEach(() => {
    mock.restore();
  });

  test("renders exercise data from the backend", async () => {
    const mockExercises = [
      {
        _id: "1",
        username: mockUser.username,
        exerciseType: "Cycling",
        description: "",
        duration: 60,
        date: new Date().toISOString(),
      },
      {
        _id: "2",
        username: mockUser.username,
        exerciseType: "Running",
        description: "",
        duration: 30,
        date: new Date().toISOString(),
      },
    ];

    mock.onGet("/exercises").reply(200, mockExercises); 

    renderWithTheme(<Journal currentUser={mockUser} />);

    await waitFor(() => {
      expect(screen.getByText("Cycling")).toBeInTheDocument();
      expect(screen.getByText("60 mins")).toBeInTheDocument();
      expect(screen.getByText("Running")).toBeInTheDocument();
      expect(screen.getByText("30 mins")).toBeInTheDocument();
    });
  });
});

