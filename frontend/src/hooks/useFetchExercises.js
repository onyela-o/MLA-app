import { useState } from "react";
import moment from "moment";
import config from "../config/config";

export function useFetchExercises() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchExercises = async (username, startDate, endDate) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${config.apiUrl}/exercises`);
      const allExercises = await res.json();

      const filtered = allExercises.filter((ex) => {
        const date = new Date(ex.date);
        return (
          ex.username.toLowerCase() === username.toLowerCase() &&
          date >= new Date(startDate) &&
          date <= new Date(endDate)
        );
      });

      const withEditing = filtered.map((ex) => ({
        ...ex,
        isEditing: false,
      }));

      return withEditing;
    } catch (err) {
      console.error("Error fetching exercises:", err);
      setError(err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchExercises,
    loading,
    error,
  };
}

