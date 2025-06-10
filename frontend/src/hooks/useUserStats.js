import { useApiRequest } from "../hooks/useApiRequest";
import { GET_USER_STATS } from "../graphql/queries/queries";
import config from "../config/config";

export function useUserStats() {
  const { request, loading, error } = useApiRequest((username) => ({
    method: "post",
    url: `${config.apiUrl}/stats/`,
    data: {
      query: GET_USER_STATS,
      variables: { username },
    },
    headers: {
      "Content-Type": "application/json",
    },
  }));

  return {
    fetchUserStats: request,
    loading,
    error,
  };
}
