import styled from 'styled-components';

export const ChartContainer = styled.div`
  background-color: white;
  border-radius: ${({ theme }) => theme.borderRadius};
  padding: ${({ theme }) => theme.spacing.md};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const ChartTitle = styled.h4`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  text-align: center;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textDark};
`;


export const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      ticks: {
        color: '#333333',
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: '#333333',
      },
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
