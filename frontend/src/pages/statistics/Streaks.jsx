import { Link } from "react-router-dom";
import { CardContent, Typography } from "@mui/material";
import { isToday, isYesterday } from "./streaks.utils";
import { StreaksData, StreakCard } from "./Statistics.styles";
import { useStreaksStats } from "../../hooks/useStreaksStats";

const EncouragingMessage = ({ lastDateInStreak }) => {
  const isStreakEndToday = isToday(new Date(lastDateInStreak ?? ""));
  const isStreakEndYesterday = isYesterday(new Date(lastDateInStreak ?? ""));

  return (
    <>
      {!isStreakEndToday && !isStreakEndYesterday && (
        <p>
          <Link to="/trackExercise">Add a workout today</Link> and restart your exercise journey!
        </p>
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
const StreakCards = ({ streakSummary }) => {
  const { totalDays, longestStreak, currentStreak } = streakSummary || {};

  const cardData = [
    { label: "Total Workouts", value: totalDays },
    { label: "Longest Streak", value: longestStreak },
    { label: "Current Streak", value: currentStreak },
  ];

  return (
    <StreaksData>
      {cardData.map((data, index) => (
        <StreakCard key={index}>
          <CardContent sx={{ padding: 1.5 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {data.label}
            </Typography>
            <Typography variant="h6" fontWeight="bold" textAlign="center">
              {data.value}
            </Typography>
          </CardContent>
        </StreakCard>
      ))}
    </StreaksData>
  );
};

export const Streaks = ({ currentUser }) => {
  const { streakData, loading, error } = useStreaksStats(currentUser);

  if (loading) {
    return <p>Loading streak data...</p>;
  }

  if (error) {
    return <p>Oops! Try again later</p>;
  }

  return (
    <div className="streaks-container">
      <h2>Workout Streaks</h2>
      {streakData && <EncouragingMessage lastDateInStreak={streakData.lastDateInStreak} />}
      {streakData ? <StreakCards streakSummary={streakData} /> : <p>Loading streak data...</p>}
    </div>
  );
};
