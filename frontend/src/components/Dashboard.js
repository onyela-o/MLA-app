import React, { useState, useEffect } from 'react';
import {
  Chart,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';
import moment from 'moment';
import { request, gql } from 'graphql-request';
import config from '../config/config';

import DoughnutChart from './DoughnutChart';
import BarChart from './BarChart';

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = ({ currentUser }) => {
  const [overallStats, setOverallStats] = useState([]);
  const [weeklyStats, setWeeklyStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const startDate = moment().startOf('week').format('YYYY-MM-DD');
  const endDate = moment().endOf('week').format('YYYY-MM-DD');

  const fetchStats = async () => {
    try {
      setLoading(true);
      const overallQuery = gql`
        query GetUserStats($username: String!) {
          userStats(username: $username) {
            exerciseType
            totalDuration
          }
        }
      `;

      const weeklyQuery = gql`
        query GetWeeklyStats($username: String!, $startDate: String!, $endDate: String!) {
          weeklyUserStats(username: $username, startDate: $startDate, endDate: $endDate) {
            exerciseType
            totalDuration
          }
        }
      `;

      const [overallData, weeklyData] = await Promise.all([
        request(`${config.apiUrl}/stats/`, overallQuery, { username: currentUser }),
        request(`${config.apiUrl}/stats/`, weeklyQuery, { username: currentUser, startDate, endDate }),
      ]);

      setOverallStats(overallData.userStats);
      setWeeklyStats(weeklyData.weeklyUserStats);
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

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-section">
        <h4>Overall Stats</h4>
        {overallStats.length > 0 ? (
          <DoughnutChart data={overallStats} />
        ) : (
          <p>No overall data available</p>
        )}
      </div>

      <div className="dashboard-section">
        <h4>Weekly Stats</h4>
        <p><strong>{startDate}</strong> to <strong>{endDate}</strong></p>
        {weeklyStats.length > 0 ? (
          <BarChart data={weeklyStats} startDate={startDate} endDate={endDate} />
        ) : (
          <p>No weekly data available</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;


