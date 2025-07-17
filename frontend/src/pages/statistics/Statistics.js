import React, { useState, useEffect } from "react";
import { useUserStats } from "../../hooks/useUserStats";
import Dashboard from "../../components/dashboard/Dashboard";
import { DashboardWrapper } from "./Statistics.styles";
import { OverallEffortSummary } from "./OverallEffortSummary";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

import SummaryIcon from "@mui/icons-material/Subject";
import BarChartIcon from "@mui/icons-material/BarChart";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import { Streaks } from "./Streaks";

const Statistics = ({ currentUser }) => {
  const [exercises, setExercises] = useState([]);
  const { fetchUserStats } = useUserStats();

  const [tabIndex, setTabIndex] = useState(0);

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

  const handleChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Box sx={{ display: "flex", height: "100%" }}>
      <Tabs
        orientation="vertical"
        value={tabIndex}
        onChange={handleChange}
        aria-label="Statistics Tabs"
        sx={{
          borderRight: 1,
          borderColor: "divider",
          minWidth: 150,
        }}
      >
        <Tab icon={<SummaryIcon />} iconPosition="start" label="Summary" />
        <Tab icon={<BarChartIcon />} iconPosition="start" label="Charts" />
        <Tab icon={<WhatshotIcon />} iconPosition="start" label="Streaks" />
      </Tabs>

      <Box sx={{ flexGrow: 1, p: 2 }}>
        {tabIndex === 0 && <OverallEffortSummary currentUser={currentUser} exercises={exercises} />}
        {tabIndex === 1 && (
          <DashboardWrapper>
            <Dashboard currentUser={currentUser} />
          </DashboardWrapper>
        )}
        {tabIndex === 2 && <Streaks currentUser={currentUser} />}
      </Box>
    </Box>
  );
};
export default Statistics;
