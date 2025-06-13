import React from 'react';
import { Bar } from 'react-chartjs-2';
import { barChartOptions } from './BarChart.styles';

const BarChart = ({ data, startDate, endDate }) => {
  const chartData = {
    labels: data.map(stat => stat.exerciseType),
    datasets: [
      {
        label: `Duration (${startDate} - ${endDate})`,
        data: data.map(stat => stat.totalDuration),
        backgroundColor: '#c99db1',
      },
    ],
  };

  

  return <Bar data={chartData} options={barChartOptions} />;
};

export default BarChart;

