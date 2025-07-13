import { useApiRequest } from "./useApiRequest";
import activityTrackingApi from "../api/activityTrackingApi";

export function useConnectFitBit() {
  const { request, response, loading, error } = useApiRequest(
    (payload) => ({
      method: "get",
      url: "/fitbit/connect",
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
