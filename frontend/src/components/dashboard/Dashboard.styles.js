import styled from 'styled-components';

export const ChartWrapper = styled.div`
  width: 100%;
  max-width: 100%;
  height: 300px;
  margin: 0 auto;

  canvas {
    height: 100% !important;
    width: 100% !important;
  }
`;


export const DashboardContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
`;

export const DashboardSection = styled.section`
  background-color: white;
  border-radius: ${({ theme }) => theme.borderRadius};
  padding: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

export const SectionHeading = styled.h4`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textDark};
  text-align: center;
`;

export const Subtext = styled.p`
  margin-top: -4px;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
`;


export const ErrorMessage = styled.div`
  text-align: center;
  color: red;
  margin-top: ${({ theme }) => theme.spacing.md};
`;

export const LoadingMessage = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: ${({ theme }) => theme.spacing.md};
`;
