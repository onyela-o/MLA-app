import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import TrackExercise from "../components/trackExercise";
import { trackExercise } from "../../api";

jest.mock("../api", () => ({
  trackExercise: jest.fn(),
}));

describe("TrackExercise Component", () => {
  const currentUser = "testUser";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders form fields correctly", () => {
    render(<TrackExercise currentUser={currentUser} />);
    expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Duration/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Save activity/i })
    ).toBeInTheDocument();
  });

  test('shows custom input when "Other" option is selected', () => {
    render(<TrackExercise currentUser={currentUser} />);
    fireEvent.click(screen.getByRole("button", { name: /Other/i }));
    expect(
      screen.getByLabelText(/Enter a custom activity type/i)
    ).toBeInTheDocument();
  });

  test("submits a default exercise type", async () => {
    trackExercise.mockResolvedValueOnce({
      data: { message: "Exercise added!" },
    });

    render(<TrackExercise currentUser={currentUser} />);

    fireEvent.click(screen.getByRole("button", { name: /Running/i }));
    fireEvent.change(screen.getByLabelText(/Description/i), {
      target: { value: "Jogging in park" },
    });
    fireEvent.change(screen.getByLabelText(/Duration/i), {
      target: { value: "30" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Save activity/i }));

    await waitFor(() =>
      expect(trackExercise).toHaveBeenCalledWith(
        expect.objectContaining({
          username: currentUser,
          exerciseType: "Running",
          description: "Jogging in park",
          duration: 30,
        })
      )
    );

    expect(
      await screen.findByText(/Activity logged successfully!/i)
    ).toBeInTheDocument();
  });

  test('shows an error if "Other" is selected but no custom input has been entered', async () => {
    render(<TrackExercise currentUser={currentUser} />);
    fireEvent.click(screen.getByRole("button", { name: /Other/i }));
    fireEvent.change(screen.getByLabelText(/Description/i), {
      target: { value: "Something fun" },
    });
    fireEvent.change(screen.getByLabelText(/Duration/i), {
      target: { value: "20" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Save activity/i }));

    await screen.findByText(/Please enter a custom activity name./i);
  });
});
