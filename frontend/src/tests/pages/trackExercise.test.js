import React from "react";
import { renderWithTheme } from "../utils/renderWithTheme";
import TrackExercise from "../../pages/TrackExercise";
import { fireEvent, screen, waitFor } from "@testing-library/react";

const currentUser = "testUser";

beforeEach(() => {
  window.SpeechRecognition = jest.fn().mockImplementation(() => ({
    start: jest.fn(),
    stop: jest.fn(),
    abort: jest.fn(),
    onresult: null,
  }));
});


describe("TrackExercise Component", () => {
  test('shows custom input when "Other" option is selected', async () => {
    renderWithTheme(<TrackExercise currentUser={currentUser} />);

    fireEvent.click(screen.getByRole("button", { name: /other/i }));

    expect(await screen.findByLabelText(/Enter a custom activity type/i)).toBeInTheDocument();
  });

  test('shows an error if "other" is selected but no custom input has been entered', async () => {
    renderWithTheme(<TrackExercise currentUser={currentUser} />);

    fireEvent.click(screen.getByRole("button", { name: /other/i }));

    fireEvent.click(screen.getByRole("button", { name: /save activity/i }));

    await waitFor(() =>
      expect(screen.getByText(/please enter a custom activity name/i)).toBeInTheDocument()
    );
  });

   test("voice toggle defaults to off and no icons are shown", () => {
    renderWithTheme(<TrackExercise currentUser={currentUser} />);

    const toggle = screen.getByLabelText(/Enable Voice Input/i);
    expect(toggle).not.toBeChecked();

    expect(screen.queryByTestId("mic-icon")).not.toBeInTheDocument();
  });

  test("enabling voice toggle shows voice icons", () => {
    renderWithTheme(<TrackExercise currentUser={currentUser} />);

    const toggle = screen.getByLabelText(/Enable Voice Input/i);

    fireEvent.click(toggle);
    expect(toggle).toBeChecked();

    expect(screen.getAllByTestId("mic-icon").length).toBeGreaterThan(0);
  });
});
