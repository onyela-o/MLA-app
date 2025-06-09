import styled from 'styled-components';

export const StatsContainer = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
`;

export const SectionTitle = styled.h4`
  margin-top: ${({ theme }) => theme.spacing.lg};  
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 1.3rem;
  color: ${({ theme }) => theme.colors.textDark};
  text-align: center;
  
`;

export const ExerciseCard = styled.div`
  background-color: white;
  border: 1px solid
    ${({ theme, index }) => {
      const colors = [theme.colors.coral, theme.colors.peach];
      return colors[index % colors.length];
    }};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
`;

export const ExerciseLabel = styled.div`
  font-weight: bold;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

export const Duration = styled.div`
  margin-bottom: 0.5rem;
`;

export const DashboardWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

export const NoData = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;
