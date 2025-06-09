import React from "react";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import TrackExercise from "../../pages/TrackExercise";
import { useTrackExercise } from "../../hooks/useTrackExercise";
import { renderWithTheme } from "../utils/renderWithTheme";

const mockTrackExercise = jest.fn();

jest.mock("../../hooks/useTrackExercise", () => ({
  __esModule: true,
  useTrackExercise: () => ({
    trackExercise: mockTrackExercise,
    loading: false,
    error: null,
  }),
}));


describe("TrackExercise Component", () => {
  const currentUser = "testUser";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders form fields correctly", () => {
    renderWithTheme(<TrackExercise currentUser={currentUser} />);
    expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Duration/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Save activity/i })
    ).toBeInTheDocument();
  });

  test('shows custom input when "Other" option is selected', () => {
  renderWithTheme(<TrackExercise currentUser={currentUser} />);
  screen.debug()
  fireEvent.click(screen.getByRole("button", { name: /Other/i }));

  expect(
    screen.getByLabelText(/Enter a custom activity type/i)
  ).toBeInTheDocument();
});


  xtest("submits a default exercise type", async () => {
    mockTrackExercise.mockResolvedValueOnce({
      data: { message: "Exercise added!" },
    });

    renderWithTheme(<TrackExercise currentUser={currentUser} />);

    fireEvent.click(screen.getByRole("button", { name: /Running/i }));
    fireEvent.change(screen.getByLabelText(/Description/i), {
      target: { value: "Jogging in park" },
    });
    fireEvent.change(screen.getByLabelText(/Duration/i), {
      target: { value: "30" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Save activity/i }));

    await waitFor(() =>
      expect(mockTrackExercise).toHaveBeenCalledWith(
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

 xtest('shows an error if "Other" is selected but no custom input has been entered', async () => {
  renderWithTheme(<TrackExercise currentUser={currentUser} />);

  fireEvent.click(screen.getByTitle("Other")); 
  fireEvent.change(screen.getByLabelText(/Description/i), {
    target: { value: "Something fun" },
  });
  fireEvent.change(screen.getByLabelText(/Duration/i), {
    target: { value: "20" },
  });

  fireEvent.click(screen.getByRole("button", { name: /Save activity/i }));

  await waitFor(() =>
  expect(
    screen.getByText((content, element) =>
      element?.textContent?.includes("Please enter a custom activity name")
    )
  ).toBeInTheDocument()
);

});

});
