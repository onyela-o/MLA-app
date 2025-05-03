import { render, screen } from "@testing-library/react";
import React from 'react';
import App from "./App";

test("renders app title", () => {
  render(<App />);
  const title = screen.getByText(/mla fitness app/i);
  expect(title).toBeInTheDocument();
});
