import React, { useState, useEffect } from "react";
import { useUserStats } from "../../hooks/useUserStats";
import Dashboard from "../../components/dashboard/Dashboard";
import { DashboardWrapper } from "./Statistics.styles";
import { OverallEffortSummary } from "./OverallEffortSummary";
import SummaryIcon from "@mui/icons-material/Subject";
import BarChartIcon from "@mui/icons-material/BarChart";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import { TabsRoot, TabsList, TabsTrigger, TabsIcon, TabsContent } from "./Statistics.styles";

const Statistics = ({ currentUser }) => {
  const [exercises, setExercises] = useState([]);
  const { fetchUserStats, loading, error } = useUserStats();

  const fetchStatistics = async () => {
    if (!currentUser) return;

    try {
      const data = await fetchUserStats(currentUser);
      setExercises(data?.userStats || []);
    } catch (err) {
      console.error("Failed to fetch stats:", err?.message);
    }
  };

  useEffect(() => {
    if (!currentUser) return;
    fetchStatistics();
  }, [currentUser]);

  return (
    <TabsRoot defaultValue="summary" orientation="vertical">
      <TabsList>
        <TabsTrigger value="summary">
          <TabsIcon>
            <SummaryIcon />
          </TabsIcon>
          Summary
        </TabsTrigger>
        <TabsTrigger value="charts">
          <TabsIcon>
            <BarChartIcon />
          </TabsIcon>
          Charts
        </TabsTrigger>
        <TabsTrigger value="streaks">
          <TabsIcon>
            <WhatshotIcon />
          </TabsIcon>
          Streaks
        </TabsTrigger>
      </TabsList>

      <TabsContent value="summary">
        <OverallEffortSummary currentUser={currentUser} exercises={exercises} />
      </TabsContent>
      <TabsContent value="charts">
        <DashboardWrapper>
          <Dashboard currentUser={currentUser} />
        </DashboardWrapper>
      </TabsContent>
      <TabsContent value="streaks">
        <p>Streaks coming soon!</p>
      </TabsContent>
    </TabsRoot>
  );
};

export default Statistics;
