import React from 'react';
import { render, screen } from '@testing-library/react';


jest.mock('react-chartjs-2', () => ({
  Bar: () => <div data-testid="mock-bar-chart">Mock Bar Chart</div>,
}));

import BarChart from './../../components/barChart/BarChart';

const mockData = [
  { exerciseType: 'Swimming', totalDuration: 45 },
];

test('renders bar chart', () => {
  render(<BarChart data={mockData} startDate="2024-01-01" endDate="2024-01-07" />);
  expect(screen.getByTestId('mock-bar-chart')).toBeInTheDocument();
});





