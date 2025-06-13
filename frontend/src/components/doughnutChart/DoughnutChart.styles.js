import styled from 'styled-components';

export const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const ChartTitle = styled.h5`
  text-align: center;
  margin-bottom: 10px;
`;


export const DoughnutWrapper = styled.div`
  width: 100%;
  max-width: 350px;  /* Was 250px */
  height: 350px;     /* Was 250px */
  margin: 0 auto;

  canvas {
    max-width: 100% !important;
    max-height: 100% !important;
  }
`;

export const doughnutChartOptions = {
  maintainAspectRatio: false,
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#333333', 
      },
    },
  },
};



