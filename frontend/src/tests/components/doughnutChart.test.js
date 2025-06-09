import React from 'react';
import { render, screen } from '@testing-library/react';


jest.mock('react-chartjs-2', () => ({
  Doughnut: () => <div data-testid="mock-doughnut">Mock Doughnut Chart</div>,
}));

import DoughnutChart from '../../components/doughnutChart/DoughnutChart';

const mockData = [
  { exerciseType: 'Running', totalDuration: 120 },
  { exerciseType: 'Cycling', totalDuration: 90 },
];

test('renders doughnut chart with title', () => {
  render(<DoughnutChart data={mockData} />);
  expect(screen.getByText(/Overall Exercise Distribution/i)).toBeInTheDocument();
  expect(screen.getByTestId('mock-doughnut')).toBeInTheDocument();
});

