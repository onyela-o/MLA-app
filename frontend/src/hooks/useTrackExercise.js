import { useApiRequest } from "../hooks/useApiRequest";
import exerciseApi from "../api/exerciseApi";

export function useTrackExercise() {
  const { request, loading, error } = useApiRequest((payload) => ({
    method: "post",
    url: "/add",
    data: payload,
  }),
  exerciseApi
);

  return {
    trackExercise: request,
    loading,
    error,
  };
}
