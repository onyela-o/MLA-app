import styled from "styled-components";
import * as Tabs from "@radix-ui/react-tabs";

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
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

export const NoData = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;

export const TabsRoot = styled(Tabs.Root)`
  display: flex;
  width: 100%;
  max-width: 900px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgb(27 31 35 / 0.1);
`;

export const TabsList = styled(Tabs.List)`
  display: flex;
  flex-direction: column;
  padding: 8px 0;
  border-right: 1px solid #e1e4e8;
  background-color: #f6f8fa;
  min-width: 180px;
  margin-left: 16px;
`;

export const TabsTrigger = styled(Tabs.Trigger)`
  all: unset;
  display: flex;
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

  &[aria-selected="true"] {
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

export const TabsContent = styled(Tabs.Content)`
  flex: 1;
  padding: 20px;
  overflow-y: auto;
`;
