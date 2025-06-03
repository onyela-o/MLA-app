import React from 'react';
import { render, screen } from '@testing-library/react';
import Statistics from '../components/statistics';
import { request } from 'graphql-request';
import { act } from 'react-dom/test-utils';

jest.mock('graphql-request', () => ({
  request: jest.fn(),
  gql: (strings) => strings[0], 
}));

describe('Statistics component', () => {
  const mockUser = 'testuser';

  afterEach(() => {
    jest.clearAllMocks();
  });

test('renders greeting with username', async () => {

  request.mockResolvedValueOnce({ userStats: [] });

  await act(async () => {
    render(<Statistics currentUser={mockUser} />);
  });


  expect(
    screen.getByText(`Well done, ${mockUser}! This is your overall effort:`)
  ).toBeInTheDocument();
});

  test('renders exercise data after fetching from GraphQL', async () => {
    const mockData = {
      userStats: [
        { exerciseType: 'Running', totalDuration: 45 },
        { exerciseType: 'Swimming', totalDuration: 30 },
      ],
    };

    request.mockResolvedValueOnce(mockData);

    render(<Statistics currentUser={mockUser} />);

    expect(await screen.findByText('Running')).toBeInTheDocument();
    expect(await screen.findByText('Total Duration: 45 min')).toBeInTheDocument();
    expect(await screen.findByText('Swimming')).toBeInTheDocument();
    expect(await screen.findByText('Total Duration: 30 min')).toBeInTheDocument();
  });

  test('shows a message when no data is returned', async () => {
    request.mockResolvedValueOnce({ userStats: [] });

    render(<Statistics currentUser={mockUser} />);

    expect(await screen.findByText('No data available')).toBeInTheDocument();
  });

  test('shows  message if GraphQL causes an error', async () => {
    request.mockRejectedValueOnce(new Error('GraphQL error'));

    render(<Statistics currentUser={mockUser} />);

    expect(await screen.findByText('No data available')).toBeInTheDocument();
  });
});
