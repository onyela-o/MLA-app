import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { useTheme } from 'styled-components';
import {
  ChartContainer,
  ChartTitle,
  DoughnutWrapper,
  getDoughnutChartOptions,
} from './DoughnutChart.styles';

const DoughnutChart = ({ data }) => {
  const theme = useTheme();

  const chartData = {
    labels: data.map(stat => stat.exerciseType),
    datasets: [
      {
        label: 'Total Minutes',
        data: data.map(stat => stat.totalDuration),
        backgroundColor: theme.colors.chartPalette,
      },
    ],
  };

  return (
    <ChartContainer>
      <ChartTitle>Overall Exercise Distribution</ChartTitle>
      <DoughnutWrapper>
        <Doughnut data={chartData} options={getDoughnutChartOptions(theme)} />
      </DoughnutWrapper>
    </ChartContainer>
  );
};

export default DoughnutChart;




