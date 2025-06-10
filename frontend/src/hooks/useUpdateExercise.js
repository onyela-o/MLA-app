import { useState } from "react";
import config from "../config/config";

export function useUpdateExercise() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateExercise = async (exercise) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${config.apiUrl}/exercises/update/${exercise._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: exercise.username,
          exerciseType: exercise.exerciseType,
          description: exercise.description || "",
          duration: Number(exercise.duration),
          date: exercise.date,
        }),
      });

      if (!response.ok) throw new Error("Failed to update exercise");

      return true;
    } catch (err) {
      setError(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    updateExercise,
    loading,
    error,
  };
}
