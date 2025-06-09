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

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        ticks: {
          color: '#333333', 
        },
      },
      y: {
        ticks: {
          color: '#333333',
        },
        beginAtZero: true,
      },
    },
    plugins: {
      legend: {
        labels: {
          color: '#333333',
        },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
};

export default BarChart;

