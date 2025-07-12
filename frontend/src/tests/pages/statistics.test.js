import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Statistics from '../../pages/statistics/Statistics';
import { request } from 'graphql-request';
import { ThemeProvider } from 'styled-components';
import { theme } from '../../styles/theme';

jest.mock('graphql-request', () => ({
  request: jest.fn(),
  gql: (literals, ...substitutions) => literals.join('') 
}));

jest.mock('../../components/dashboard/Dashboard', () => () => <div>Mock Dashboard</div>);

const mockStats = [
  { exerciseType: 'Yoga', totalDuration: 60 },
];

test('renders statistics and dashboard', async () => {
  request.mockResolvedValueOnce({ userStats: mockStats });

  render(
    <ThemeProvider theme={theme}>
      <Statistics currentUser="testUser" />
    </ThemeProvider>
  );

  await waitFor(() => {
    expect(screen.getByText(/Well done, testUser/i)).toBeInTheDocument();
    expect(screen.getByText(/Yoga/i)).toBeInTheDocument();
    expect(screen.getByText(/Mock Dashboard/i)).toBeInTheDocument();
  });
});


