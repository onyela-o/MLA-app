import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Dashboard from '../../components/dashboard/Dashboard';
import { request } from 'graphql-request';
import { ThemeProvider } from 'styled-components';
import { theme } from '../../styles/theme';

jest.mock('graphql-request', () => ({
  request: jest.fn(),
  gql: (literals, ...substitutions) => literals.join('') 
}));


jest.mock('../../components/doughnutChart/DoughnutChart', () => () => <div>Mock Doughnut Chart</div>);
jest.mock('../../components/barChart/BarChart', () => () => <div>Mock Bar Chart</div>);

test('renders dashboard sections and charts', async () => {
  const mockData = [{ exerciseType: 'Pilates', totalDuration: 30 }];
  request.mockResolvedValue({ userStats: mockData, weeklyUserStats: mockData });

  render(
    <ThemeProvider theme={theme}>
      <Dashboard currentUser="testUser" />
    </ThemeProvider>
  );

  await waitFor(() => {
    expect(screen.getByText(/Your Activity by Exercise Type/i)).toBeInTheDocument();
    expect(screen.getByText(/Mock Doughnut Chart/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Mock Bar Chart/i).length).toBe(3);
  });
});


