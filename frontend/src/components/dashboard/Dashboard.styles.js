import styled from "styled-components";

export const DashboardContainer = styled.div`
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
`;

export const DashboardSection = styled.section`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border-radius: ${({ theme }) => theme.borderRadius};
  padding: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

export const SectionHeading = styled.h3`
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

export const ChartWrapper = styled.div`
  width: 100%;
  max-width: 100%;
  height: 500px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  overflow-x: auto;
  padding-bottom: 8px;

  canvas {
    width: 100% !important;
    height: 100% !important;
  }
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
