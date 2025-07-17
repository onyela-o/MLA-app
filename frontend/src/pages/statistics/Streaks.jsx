import { Link } from "react-router-dom";
import { Card, CardContent, Typography, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import { request, gql } from "graphql-request";
import config from "../../config/config";
import { isToday, isYesterday } from "./streaks.utils";

const EncouragingMessage = ({ lastDateInStreak }) => {
  const isStreakEndToday = isToday(new Date(lastDateInStreak ?? ""));
  const isStreakEndYesterday = isYesterday(new Date(lastDateInStreak ?? ""));

  return (
    <>
      {!isStreakEndToday && !isStreakEndYesterday && (
        <p>Workout today and restart your exercise journey!</p>
      )}
      {isStreakEndYesterday && (
        <p>
          Don’t break the chain! Log a workout for today <Link to="/trackExercise">here</Link> and
          keep the streak strong.
        </p>
      )}
      {isStreakEndToday && <p>Great job! You've added another day to your streak!</p>}
    </>
  );
};
const ResponsiveCards = ({ streakSummary }) => {
  const { totalDays, longestStreak, currentStreak } = streakSummary || {};

  const cardData = [
    { label: "Total Workouts", value: totalDays },
    { label: "Longest Streak", value: longestStreak },
    { label: "Current Streak", value: currentStreak },
  ];

  return (
    <div className="streaks-data">
      <Stack
        direction="row"
        spacing={2}
        flexWrap="nowrap"
        justifyContent="center"
        sx={{
          overflowX: "auto",
          padding: 1,
        }}
      >
        {cardData.map((data, index) => (
          <Card key={index} sx={{ minWidth: 160, maxWidth: 180, flexShrink: 0 }}>
            <CardContent sx={{ padding: 1.5 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {data.label}
              </Typography>
              <Typography variant="h6" fontWeight="bold" textAlign="center">
                {data.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </div>
  );
};

export const Streaks = ({ currentUser }) => {
  const [streakData, setStreakData] = useState(null);
  useEffect(() => {
    const fetchStreakStatistics = async () => {
      const query = gql`
        query GetUserExcerciseStreak($username: String!) {
          userStreakSummary(username: $username) {
            totalDays
            longestStreak
            currentStreak
            lastDateInStreak
          }
        }
      `;

      try {
        const data = await request(`${config.apiUrl}/stats/`, query, {
          username: currentUser,
        });
        setStreakData(data.userStreakSummary);
      } catch (error) {
        console.log("eeeeek");
        // console.error("GraphQL fetch error:", error?.message);
      }
    };

    fetchStreakStatistics();
  }, [currentUser]);

  return (
    <div className="streaks-container">
      <h2>Workout Streaks</h2>
      {streakData && <EncouragingMessage lastDateInStreak={streakData.lastDateInStreak} />}
      {streakData ? <ResponsiveCards streakSummary={streakData} /> : <p>Loading streak data...</p>}
    </div>
  );
};
