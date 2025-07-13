import { useState, useCallback } from "react";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";

export function useApiRequest(configBuilder, apiInstance = createAuthenticatedApi()) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const request = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);

      try {
        const config = configBuilder(...args);

        if (typeof config.customRequest === "function") {
          const result = await config.customRequest();
          return result;
        }

        const {
          method = "get",
          url,
          data,
          params,
          headers,
        } = config;

        const apiResponse = await apiInstance.request({
          method,
          url,
          data,
          params,
          headers,
        });

        setResponse(apiResponse.data);
        return apiResponse.data;
      } catch (err) {
        console.error("API request failed:", err);
        setError(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [configBuilder, apiInstance]
  );

  return { request, response, loading, error };
}



