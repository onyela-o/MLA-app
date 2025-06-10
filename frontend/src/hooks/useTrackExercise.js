import { useApiRequest } from "../hooks/useApiRequest";

export function useTrackExercise() {
  const { request, loading, error } = useApiRequest((payload) => ({
    method: "post",
    url: "/exercises/add",
    data: payload,
  }));

  return {
    trackExercise: request,
    loading,
    error,
  };
}
