import { useApiRequest } from "./useApiRequest";

export function useDeleteExercise() {
  const { request, loading, error, response } = useApiRequest((exercise) => {
    if (!exercise || !exercise._id) {
      return {};
    }

    const payload = {
      method: "delete",
      url: `/exercises/${exercise._id}`,
      headers: {
        "Content-Type": "application/json",
      },
    };
    return payload;
  });

  return {
    deleteExercise: request,
    response,
    loading,
    error,
  };
}
