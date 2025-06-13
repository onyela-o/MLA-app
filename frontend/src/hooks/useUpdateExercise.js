import { useApiRequest } from "../hooks/useApiRequest";

export function useUpdateExercise() {
  const { request, loading, error } = useApiRequest((exercise) => ({
    method: "put",
    url: `/exercises/update/${exercise._id}`,
    data: {
      username: exercise.username,
      exerciseType: exercise.exerciseType,
      description: exercise.description || "",
      duration: Number(exercise.duration),
      date: exercise.date,
    },
    headers: {
      "Content-Type": "application/json",
    },
  }));

  return {
    updateExercise: request,
    loading,
    error,
  };
}


