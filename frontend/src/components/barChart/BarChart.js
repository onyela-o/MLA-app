import React from "react";
import { Bar } from "react-chartjs-2";
import { useTheme } from "styled-components";
import { getBarChartOptions } from "./BarChart.styles";

const BarChart = ({ data, startDate, endDate }) => {
  const theme = useTheme();

  const chartData = {
    labels: data.map((stat) => stat.exerciseType),
    datasets: [
      {
        label: `Duration (${startDate} - ${endDate})`,
        data: data.map((stat) => stat.totalDuration),
        backgroundColor: theme.colors.chartBar,
      },
    ],
  };

  const chartOptions = getBarChartOptions(theme);

  return <Bar data={chartData} options={chartOptions} />;
};

export default BarChart;
