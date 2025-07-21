import { useState, useEffect } from "react";
import { request } from "graphql-request";
import config from "../config/config";
import { GET_USER_EXERCISE_STREAK } from "../graphql/queries/queries";
import { reportError } from "../utils/errorReporting";

export const useStreaksStats = (username) => {
  const [streakData, setStreakData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const fetchStreakData = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await request(`${config.apiUrl}/stats/`, GET_USER_EXERCISE_STREAK, {
          username,
        });
        setStreakData(data.userStreakSummary);
      } catch (err) {
        reportError(err, "streaks-fetch", { username });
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
