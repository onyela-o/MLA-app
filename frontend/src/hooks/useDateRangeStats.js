import { useState, useEffect } from "react";
import moment from "moment";
import { request, gql } from "graphql-request";
import config from "../config/config";

const dateRanges = {
  thisWeek: {
    start: moment().startOf("isoWeek").format("YYYY-MM-DD"),
    end: moment().endOf("isoWeek").format("YYYY-MM-DD"),
  },
  lastWeek: {
    start: moment().subtract(1, "weeks").startOf("isoWeek").format("YYYY-MM-DD"),
    end: moment().subtract(1, "weeks").endOf("isoWeek").format("YYYY-MM-DD"),
  },
  thisMonth: {
    start: moment().startOf("month").format("YYYY-MM-DD"),
    end: moment().endOf("month").format("YYYY-MM-DD"),
  },
  overall: {
    start: null,
    end: null,
  },
};

export const useDateRangeStats = (username, selectedPeriod) => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const fetchStats = async () => {
      setLoading(true);
      setError(null);

      const { start, end } = dateRanges[selectedPeriod];

      const weeklyQuery = gql`
        query GetWeeklyStats($username: String!, $startDate: String!, $endDate: String!) {
          weeklyUserStats(username: $username, startDate: $startDate, endDate: $endDate) {
            exerciseType
            totalDuration
          }
        }
      `;

      const overallQuery = gql`
        query GetUserStats($username: String!) {
          userStats(username: $username) {
            exerciseType
            totalDuration
          }
        }
      `;

      try {
        const response =
          selectedPeriod === "overall"
            ? await request(`${config.apiUrl}/stats/`, overallQuery, { username })
            : await request(`${config.apiUrl}/stats/`, weeklyQuery, {
                username,
                startDate: start,
                endDate: end,
              });

        const result = selectedPeriod === "overall" ? response.userStats : response.weeklyUserStats;
        setStats(result);
      } catch (err) {
        console.error("Fetch error:", err.message);
        setError("Failed to load stats");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [username, selectedPeriod]);

  return {
    stats,
    loading,
    error,
    dateRange: dateRanges[selectedPeriod],
  };
};
