import { useCallback } from "react";
import { useApiRequest } from "./useApiRequest";

export function useFetchExercises() {
  const { request, loading, error } = useApiRequest(() => ({
    url: "/exercises",
  }));

  const fetchExercises = useCallback(
    async (username, startDate, endDate) => {
      const allExercises = await request();
      if (!allExercises) return [];

      const filtered = allExercises.filter((ex) => {
        const date = new Date(ex.date);

        return (
          ex.username &&
          ex.username.toLowerCase() === username.toLowerCase() &&
          date >= new Date(startDate) &&
          date <= new Date(endDate)
        );
      });

      return filtered.map((ex) => ({
        ...ex,
        isEditing: false,
        username,
      }));
    },
    [request]
  );

  return {
    fetchExercises,
    loading,
    error,
  };
}
