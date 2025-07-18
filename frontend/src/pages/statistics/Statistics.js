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
    <StatsContainer>
      <SectionTitle>Well done, {currentUser}! This is your overall effort:</SectionTitle>

      {exercises.length > 0 ? (
        exercises.map((item, index) => (
          <ExerciseCard key={index} index={index}>
            <ExerciseLabel>{item.exerciseType}</ExerciseLabel>
            <Duration>Total Duration: {item.totalDuration} min</Duration>
          </ExerciseCard>
        ))
      ) : (
        <NoData>No data available</NoData>
      )}
      {tabIndex === 2 && <p>Streaks coming soon!</p>}
    </StatsContainer>
  );
};

export default Statistics;
