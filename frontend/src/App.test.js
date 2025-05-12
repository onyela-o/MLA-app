import { render, screen } from "@testing-library/react";
import React from 'react';
import App from "./App";

test("renders learn react link", () => {
  render(<App />);
  const title = screen.getByText(/MLA Fitness App/i);
  expect(title).toBeInTheDocument();
});
