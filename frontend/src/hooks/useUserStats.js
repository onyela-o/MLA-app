import { useState } from "react";
import { request } from "graphql-request";
import { GET_USER_STATS } from "../graphql/queries/queries";
import config from "../config/config";

export function useUserStats() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUserStats = async (username) => {
    setLoading(true);
    setError(null);

    try {
      const data = await request(`${config.apiUrl}/stats/`, GET_USER_STATS, {
        username,
      });
      return data;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchUserStats,
    loading,
    error,
  };
}

