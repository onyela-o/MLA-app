import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { ChartContainer, ChartTitle } from './DoughnutChart.styles';

const DoughnutChart = ({ data }) => {
  const chartData = {
    labels: data.map(stat => stat.exerciseType),
    datasets: [
      {
        label: 'Total Minutes',
        data: data.map(stat => stat.totalDuration),
        backgroundColor: [
          '#eb3486', '#f571ac', '#f53794', '#537bc4', '#c99db1',
          '#fa0573', '#00a950', '#58595b', '#8549ba',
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
      <div className="doughnut-wrapper">
        <Doughnut data={chartData} options={chartOptions} />
      </div>
    </ChartContainer>
  );
};

export default DoughnutChart;

