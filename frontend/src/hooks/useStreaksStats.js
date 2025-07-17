import { useState, useEffect } from "react";
import { request, gql } from "graphql-request";
import config from "../config/config";

export const useStreaksStats = (username) => {
  const [streakData, setStreakData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const fetchStreakData = async () => {
      setLoading(true);
      setError(null);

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
        const data = await request(`${config.apiUrl}/stats/`, query, { username });
        setStreakData(data.userStreakSummary);
      } catch (err) {
        console.error("Fetch error:", err.message);
        setError("Failed to load streak data");
      } finally {
        setLoading(false);
      }
    };

    fetchStreakData();
  }, [username]);

  return {
    streakData,
    loading,
    error,
  };
};
