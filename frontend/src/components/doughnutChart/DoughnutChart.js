import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { ChartContainer, ChartTitle, DoughnutWrapper } from './DoughnutChart.styles';

const DoughnutChart = ({ data }) => {
  const chartData = {
    labels: data.map(stat => stat.exerciseType),
    datasets: [
      {
        label: 'Total Minutes',
        data: data.map(stat => stat.totalDuration),
        backgroundColor: [
          '#fb3486', '#f571ac', '#95849c', '#537bc4', '#c99db1',
          '#fa0573', '#bdf2ee', '#58595b', '#8549ba',
        ],
      },
    ],
  };

  const chartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  return (
    <ChartContainer>
      <ChartTitle>Overall Exercise Distribution</ChartTitle>
      <DoughnutWrapper>
        <Doughnut data={chartData} options={chartOptions} />
      </DoughnutWrapper>
    </ChartContainer>
  );
};

export default DoughnutChart;


