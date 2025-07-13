import { useApiRequest } from "./useApiRequest";
import activityTrackingApi from "../api/activityTrackingApi";

export function useFitBit() {
  const { request, response, loading, error } = useApiRequest(
    (payload) => ({
      method: "get",
      url: "/fitbit/test",
      data: payload,
    }),
    activityTrackingApi
  );

  return {
    request,
    response,
    loading,
    error,
  };
}
