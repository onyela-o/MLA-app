import React, { useState } from 'react';
import { useDateRangeStats } from '../../hooks/useDateRangeStats';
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

import {
  DashboardContainer,
  DashboardSection,
  SectionHeading,
  Subtext,
  ChartWrapper,
  LoadingMessage,
  ErrorMessage,
} from './Dashboard.styles';

import DoughnutChart from '../doughnutChart/DoughnutChart';
import BarChart from '../barChart/BarChart';

import { Button, ButtonGroup } from '@mui/material';

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = ({ currentUser }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('thisWeek');
  const { stats, loading, error, dateRange } = useDateRangeStats(currentUser, selectedPeriod);

  const getPeriodLabel = () => {
    if (selectedPeriod === 'overall') return 'All-time stats';
    return `${moment(dateRange.start).format('D MMMM')} to ${moment(dateRange.end).format('D MMMM')}`;
  };

  const periods = [
    { key: 'thisWeek', label: 'This Week' },
    { key: 'lastWeek', label: 'Last Week' },
    { key: 'thisMonth', label: 'This Month' },
    { key: 'overall', label: 'Overall' },
  ];

  if (loading) return <LoadingMessage>Loading...</LoadingMessage>;
  if (error) return <ErrorMessage>{error}</ErrorMessage>;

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
                startDate={dateRange.start}
                endDate={dateRange.end}
              />
            )}
          </ChartWrapper>
        ) : (
          <p>No data available for this period.</p>
        )}
      </DashboardSection>
    </DashboardContainer>
  );
};

export default Dashboard;







