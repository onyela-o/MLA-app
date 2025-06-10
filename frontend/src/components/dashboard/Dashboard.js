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

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = ({ currentUser }) => {
  const [overallStats, setOverallStats] = useState([]);
  const [weeklyStats, setWeeklyStats] = useState([]);
  const [lastWeekStats, setLastWeekStats] = useState([]);
  const [monthlyStats, setMonthlyStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const thisWeekStart = moment().startOf('isoWeek').format('YYYY-MM-DD');
  const thisWeekEnd = moment().endOf('isoWeek').format('YYYY-MM-DD');
  const lastWeekStart = moment().subtract(1, 'weeks').startOf('isoWeek').format('YYYY-MM-DD');
  const lastWeekEnd = moment().subtract(1, 'weeks').endOf('isoWeek').format('YYYY-MM-DD');
  const monthStart = moment().startOf('month').format('YYYY-MM-DD');
  const monthEnd = moment().endOf('month').format('YYYY-MM-DD');

  const formatDateWithSuffix = (dateStr) => {
    const date = moment(dateStr);
    const day = date.date();
    const month = date.format('MMMM');

    const getSuffix = (d) => {
      if (d > 3 && d < 21) return 'th';
      switch (d % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
      }
    };

    return `${day}${getSuffix(day)} ${month}`;
  };

  const fetchStats = async () => {
    try {
      setLoading(true);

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

      const [overallData, thisWeekData, lastWeekData, monthlyData] = await Promise.all([
        request(`${config.apiUrl}/stats/`, overallQuery, { username: currentUser }),
        request(`${config.apiUrl}/stats/`, weeklyQuery, {
          username: currentUser,
          startDate: thisWeekStart,
          endDate: thisWeekEnd,
        }),
        request(`${config.apiUrl}/stats/`, weeklyQuery, {
          username: currentUser,
          startDate: lastWeekStart,
          endDate: lastWeekEnd,
        }),
        request(`${config.apiUrl}/stats/`, weeklyQuery, {
          username: currentUser,
          startDate: monthStart,
          endDate: monthEnd,
        }),
      ]);

      setOverallStats(overallData.userStats);
      setWeeklyStats(thisWeekData.weeklyUserStats);
      setLastWeekStats(lastWeekData.weeklyUserStats);
      setMonthlyStats(monthlyData.weeklyUserStats);
    } catch (err) {
      console.error('Error fetching stats:', err.message);
      setError('Failed to load stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchStats();
    }
  }, [currentUser]);

  if (loading) return <LoadingMessage>Loading dashboard...</LoadingMessage>;
  if (error) return <ErrorMessage>{error}</ErrorMessage>;

  return (
    <DashboardContainer>
      <DashboardSection>
        <SectionHeading>Your Activity by Exercise Type</SectionHeading>
        {overallStats.length > 0 ? (
          <ChartWrapper>
            <DoughnutChart data={overallStats} width={500} height={500} />
          </ChartWrapper>
        ) : (
          <p>No overall data available</p>
        )}
      </DashboardSection>

      <DashboardSection>
        <SectionHeading>This Week's Stats</SectionHeading>
        <Subtext>{formatDateWithSuffix(thisWeekStart)} to {formatDateWithSuffix(thisWeekEnd)}</Subtext>
        {weeklyStats.length > 0 ? (
          <ChartWrapper>
            <BarChart data={weeklyStats} startDate={thisWeekStart} endDate={thisWeekEnd} />
          </ChartWrapper>
        ) : (
          <p>No data available for this week</p>
        )}
      </DashboardSection>

      <DashboardSection>
        <SectionHeading>Last Week's Stats</SectionHeading>
        <Subtext>{formatDateWithSuffix(lastWeekStart)} to {formatDateWithSuffix(lastWeekEnd)}</Subtext>
        {lastWeekStats.length > 0 ? (
          <ChartWrapper>
            <BarChart data={lastWeekStats} startDate={lastWeekStart} endDate={lastWeekEnd} />
          </ChartWrapper>
        ) : (
          <p>No data available for last week</p>
        )}
      </DashboardSection>

      <DashboardSection>
        <SectionHeading>This Month's Stats</SectionHeading>
        <Subtext>{formatDateWithSuffix(monthStart)} to {formatDateWithSuffix(monthEnd)}</Subtext>
        {monthlyStats.length > 0 ? (
          <ChartWrapper>
            <BarChart data={monthlyStats} startDate={monthStart} endDate={monthEnd} />
          </ChartWrapper>
        ) : (
          <p>No data available for this month</p>
        )}
      </DashboardSection>
    </DashboardContainer>
  );
};

export default Dashboard;







