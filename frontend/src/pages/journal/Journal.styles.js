import styled from "styled-components";

export const JournalContainer = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
`;

export const DateNav = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const FormField = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

export const ExerciseTitle = styled.h5`
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
`;

export const Duration = styled.p`
  margin: 4px 0 0 0;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const DateText = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 500;
  flex-grow: 1;
  justify-content: center;
  text-align: center;
`;

export const Header = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const JournalCard = styled.div`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border: 1px solid
    ${({ index, theme }) => {
      const colors = [theme.colors.coral, theme.colors.peach];
      return colors[index % colors.length];
    }};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
`;

export const Info = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

export const NoData = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const ActionIconBoxStyles = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 1,
  mt: 1,
  flexWrap: "wrap",
  padding: 0,
  margin: 0,
};
