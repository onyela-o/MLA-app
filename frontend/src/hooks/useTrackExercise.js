import { useApiRequest } from "../hooks/useApiRequest";
import activityTrackingApi from "../api/activityTrackingApi";

export function useTrackExercise() {
  const { request, loading, error } = useApiRequest(
    (payload) => ({
      method: "post",
      url: "/add",
      data: payload,
    }),
    activityTrackingApi
  );

  return {
    trackExercise: request,
    loading,
    error,
  };
}
