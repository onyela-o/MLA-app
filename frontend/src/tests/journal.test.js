import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Journal from '../components/journal';
import { request } from 'graphql-request';
import moment from 'moment';

jest.mock('graphql-request', () => ({
  request: jest.fn(),
  gql: (strings) => strings[0],
}));

describe('Journal component', () => {
  const mockUser = 'testuser';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders title and dates', async () => {

    request.mockResolvedValueOnce({ weeklyUserStats: [] });

    render(<Journal currentUser={mockUser} />);

    expect(screen.getByText('Weekly Exercise Journal')).toBeInTheDocument();

    const start = moment().startOf('week').format('YYYY-MM-DD');
    const end = moment().endOf('week').format('YYYY-MM-DD');

    expect(await screen.findByText(`${start} to ${end}`)).toBeInTheDocument();
  });


  test('renders exercise data from the backend', async () => {

    const mockStats = {
      weeklyUserStats: [
        { exerciseType: 'Cycling', totalDuration: 60 },
        { exerciseType: 'Running', totalDuration: 30 },
      ],
    };

    request.mockResolvedValueOnce(mockStats);

    render(<Journal currentUser={mockUser} />);

    expect(await screen.findByText('Cycling - 60 minutes')).toBeInTheDocument();
    expect(await screen.findByText('Running - 30 minutes')).toBeInTheDocument();
  });

  test('renders message when there is not any data', async () => {

    request.mockResolvedValueOnce({ weeklyUserStats: [] });

    render(<Journal currentUser={mockUser} />);

    expect(await screen.findByText('No exercises found for this period.')).toBeInTheDocument();
  });

  test('deals with issues from GraphQL', async () => {

    request.mockRejectedValueOnce(new Error('GraphQL error'));

    render(<Journal currentUser={mockUser} />);

    expect(await screen.findByText('No exercises found for this period.')).toBeInTheDocument();
  });

  test('navigates to the previous week when the user clicks the button', async () => {

    request.mockResolvedValue({ weeklyUserStats: [] }); 

    render(<Journal currentUser={mockUser} />);

    const previousButton = screen.getByText('← Previous');

    fireEvent.click(previousButton);

    const newStart = moment().startOf('week').subtract(1, 'weeks').format('YYYY-MM-DD');
    const newEnd = moment().endOf('week').subtract(1, 'weeks').format('YYYY-MM-DD');

    expect(await screen.findByText(`${newStart} to ${newEnd}`)).toBeInTheDocument();
  });

  test('navigates to the next week when the button is clicked', async () => {
    request.mockResolvedValue({ weeklyUserStats: [] }); 

    render(<Journal currentUser={mockUser} />);

    const nextButton = screen.getByText('Next →');

    fireEvent.click(nextButton);

    const newStart = moment().startOf('week').add(1, 'weeks').format('YYYY-MM-DD');
    const newEnd = moment().endOf('week').add(1, 'weeks').format('YYYY-MM-DD');

    expect(await screen.findByText(`${newStart} to ${newEnd}`)).toBeInTheDocument();
  });
});