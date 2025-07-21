import styled from "styled-components";
import { Tabs, Tab, Box } from "@mui/material";

export const SectionTitle = styled.h4`
  margin-top: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 1.3rem;
  color: ${({ theme }) => theme.colors.textDark};
  text-align: center;
`;

export const ExerciseCard = styled.div`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border: 1px solid
    ${({ theme, $index }) => {
      const colors = [theme.colors.coral, theme.colors.peach];
      return colors[$index % colors.length];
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
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

export const NoData = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;

export const TabsRoot = styled(Box)`
  display: flex;
  width: 100%;
  max-width: 900px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgb(27 31 35 / 0.1);
`;

export const StyledTabs = styled(Tabs)`
  display: flex;
  flex-direction: column;
  border-right: 1px solid #e1e4e8;
  background-color: transparent;
  min-width: 180px;
  margin-left: 16px;
  padding-top: 8px;
`;

export const StyledTab = styled(Tab)`
  all: unset;
  display: flex !important;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  font-size: 14px;
  color: #586069;
  cursor: pointer;
  border-left: 4px solid transparent;
  user-select: none;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;

  &:hover {
    background-color: #e1e4e8;
    color: #24292f;
  }

  &.Mui-selected {
    background-color: #fff;
    border-left-color: #0969da;
    color: #0969da;
    font-weight: 600;
  }
`;

export const TabsIcon = styled.span`
  display: flex;
  font-size: 18px;
  color: inherit;
`;

export const TabPanelWrapper = styled(Box)`
  flex: 1;
  padding: 20px;
  overflow-y: auto;
`;

export const StreaksData = styled.div`
  display: flex;
  justify-content: center;
  overflow-x: auto;
  padding: 1rem;
  gap: 1rem;

  @media (max-width: 600px) {
    flex-direction: column; /* Stack cards vertically on small screens */
  }
`;

export const StreakCard = styled.div`
  min-width: 160px;
  max-width: 180px;
  flex-shrink: 0;
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border: 1px solid #e0e0e0;
  border-radius: ${({ theme }) => theme.borderRadius};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  text-align: center;
`;

export const MascotImage = styled.img`
  width: 200px;
  height: auto;
  max-width: 100%;
  display: block;
  margin: 1rem auto;

  @media (max-width: 600px) {
    width: 150px;
  }
`;

export const BadgeNumber = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: ${({ $numberColor }) => $numberColor};
  font-weight: bold;
  font-size: 32px;
  user-select: none;
  pointer-events: none;
`;

export const BadgeCircle = styled(Box)`
  position: relative;
  display: inline-block;
  background-color: ${({ $backgroundColor }) => $backgroundColor};
  border-radius: 50%;
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BadgeBox = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.lg};
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.md};
  max-width: ${4 * (100 + 40)}px;
  margin-left: auto;
  margin-right: auto;
`;
