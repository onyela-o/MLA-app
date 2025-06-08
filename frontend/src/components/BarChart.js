import React from 'react';
import { Bar } from 'react-chartjs-2';

const BarChart = ({ data, startDate, endDate }) => {
  const chartData = {
    labels: data.map(stat => stat.exerciseType),
    datasets: [
      {
        label: `Duration (${startDate} - ${endDate})`,
        data: data.map(stat => stat.totalDuration),
        backgroundColor: '#4dc9f6',
      },
    ],
  };

  return <Bar data={chartData} />;
};

export default BarChart;
