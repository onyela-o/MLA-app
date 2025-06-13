import React, { useState, useEffect } from 'react';
import {
  Chart,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import moment from 'moment';
import { request, gql } from 'graphql-request';
import config from '../../config/config';

import DoughnutChart from '../doughnutChart/DoughnutChart';
import BarChart from '../barChart/BarChart';

import {
  DashboardContainer,
  DashboardSection,
  SectionHeading,
  Subtext,
  ChartWrapper,
  LoadingMessage,
  ErrorMessage,
} from './Dashboard.styles';

import { Button, ButtonGroup } from '@mui/material';

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = ({ currentUser }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('thisWeek');
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const dateRanges = {
    thisWeek: {
      start: moment().startOf('isoWeek').format('YYYY-MM-DD'),
      end: moment().endOf('isoWeek').format('YYYY-MM-DD'),
    },
    lastWeek: {
      start: moment().subtract(1, 'weeks').startOf('isoWeek').format('YYYY-MM-DD'),
      end: moment().subtract(1, 'weeks').endOf('isoWeek').format('YYYY-MM-DD'),
    },
    thisMonth: {
      start: moment().startOf('month').format('YYYY-MM-DD'),
      end: moment().endOf('month').format('YYYY-MM-DD'),
    },
    overall: {
      start: null,
      end: null,
    },
  };

  const getPeriodLabel = () => {
    if (selectedPeriod === 'overall') return 'All-time stats';
    const { start, end } = dateRanges[selectedPeriod];
    return `${moment(start).format('D MMMM')} to ${moment(end).format('D MMMM')}`;
  };

  const fetchStats = async () => {
    if (!currentUser) return;
    setLoading(true);
    setError(null);

    const { start, end } = dateRanges[selectedPeriod];

    const weeklyQuery = gql`
      query GetWeeklyStats($username: String!, $startDate: String!, $endDate: String!) {
        weeklyUserStats(username: $username, startDate: $startDate, endDate: $endDate) {
          exerciseType
          totalDuration
        }
      }
    `;

    const overallQuery = gql`
      query GetUserStats($username: String!) {
        userStats(username: $username) {
          exerciseType
          totalDuration
        }
      }
    `;

    try {
      const response =
        selectedPeriod === 'overall'
          ? await request(`${config.apiUrl}/stats/`, overallQuery, { username: currentUser })
          : await request(`${config.apiUrl}/stats/`, weeklyQuery, {
              username: currentUser,
              startDate: start,
              endDate: end,
            });

      const result = selectedPeriod === 'overall' ? response.userStats : response.weeklyUserStats;
      setStats(result);
    } catch (err) {
      console.error('Fetch error:', err.message);
      setError('Failed to load stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [currentUser, selectedPeriod]);

  if (loading) return <LoadingMessage>Loading...</LoadingMessage>;
  if (error) return <ErrorMessage>{error}</ErrorMessage>;

  const periods = [
    { key: 'thisWeek', label: 'This Week' },
    { key: 'lastWeek', label: 'Last Week' },
    { key: 'thisMonth', label: 'This Month' },
    { key: 'overall', label: 'Overall' },
  ];

  return (
  <DashboardContainer>
    <DashboardSection>
      <SectionHeading>Your Activity</SectionHeading>

      <ButtonGroup variant="outlined" color="primary" sx={{ mb: 2 }}>
        {periods.map(({ key, label }) => (
          <Button
            key={key}
            onClick={() => setSelectedPeriod(key)}
            variant={selectedPeriod === key ? 'contained' : 'outlined'}
          >
            {label}
          </Button>
        ))}
      </ButtonGroup>

      <Subtext>{getPeriodLabel()}</Subtext>

      {stats.length > 0 ? (
        <ChartWrapper>
          {selectedPeriod === 'overall' ? (
            <DoughnutChart data={stats} width={500} height={500} />
          ) : (
            <BarChart
              data={stats}
              startDate={dateRanges[selectedPeriod].start}
              endDate={dateRanges[selectedPeriod].end}
            />
          )}
        </ChartWrapper>
      ) : (
        <p>No data available for this period.</p>
      )}
    </DashboardSection>
  </DashboardContainer>
);
}
export default Dashboard;






