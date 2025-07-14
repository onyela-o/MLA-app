import { request as gqlRequest } from "graphql-request";
import { useApiRequest } from "./useApiRequest";
import { GET_USER_STATS } from "../graphql/queries/queries";
import config from "../config/config";

export function useUserStats() {
  const {
    request: fetchUserStats,
    loading,
    error,
  } = useApiRequest((username) => ({
    customRequest: () =>
      gqlRequest(`${config.apiUrl}/stats/`, GET_USER_STATS, { username }),
  }));

  return {
    fetchUserStats,
    loading,
    error,
  };
}




