import { useApiRequest } from "../hooks/useApiRequest";

export function useUpdateExercise() {
  const { request, loading, error } = useApiRequest((exercise) => {
    if (!exercise || !exercise._id) {
      console.error("Invalid exercise object passed to update:", exercise);
      return {};
    }

    const payload = {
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
    };

    console.log("📤 Sending update request:", payload);
    return payload;
  });

  return {
    updateExercise: request,
    loading,
    error,
  };
}



