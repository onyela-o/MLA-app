import { useState, useCallback } from "react";
import api from "../api/api";

export function useApiRequest(configBuilder, apiInstance = api) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);

      try {
        const {
          method = "get",
          url,
          data,
          params,
          headers,
        } = configBuilder(...args);

        const response = await apiInstance.request({
          method,
          url,
          data,
          params,
          headers,
        });

        return response.data;
      } catch (err) {
        setError(err);
        console.error("API request failed:", err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [configBuilder, apiInstance]
  );

  return { request, loading, error };
}
