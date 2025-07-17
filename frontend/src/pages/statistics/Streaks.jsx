import { Link } from "react-router-dom";
import { Card, CardContent, Typography, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import { request, gql } from "graphql-request";
import config from "../../config/config";

const ResponsiveCards = ({ streakSummary }) => {
  const { totalDays, longestStreak, currentStreak, lastDateInStreak } = streakSummary || {};

  const cardData = [
    { label: "Total Workouts", value: totalDays },
    { label: "Longest Streak", value: longestStreak },
    { label: "Current Streak", value: currentStreak },
  ];

  const isStreakEndToday = lastDateInStreak ? isToday(new Date(lastDateInStreak)) : false;
  const isStreakEndYesterday = lastDateInStreak ? isYesterday(new Date(lastDateInStreak)) : false;

  return (
    <div className="streaks-data">
      {isStreakEndYesterday && (
        <p>
          Don’t break the chain! Log a workout for today <Link to="/trackExercise">here</Link> and
          keep the streak strong.
        </p>
      )}
      {isStreakEndToday && <p>Great job! You've added another day to your streak!</p>}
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

const isSameDay = (date1, date2) => {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
};
const isToday = (date) => {
  const today = new Date();
  return isSameDay(date, today);
};

const isYesterday = (date) => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return isSameDay(date, yesterday);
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
        console.log("CURRENT DATA", data);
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
      {streakData ? <ResponsiveCards streakSummary={streakData} /> : <p>Loading streak data...</p>}
    </div>
  );
};
