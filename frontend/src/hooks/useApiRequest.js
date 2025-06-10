import { useState, useCallback } from "react";
import axios from "axios";
import config from "../config/config";

const api = axios.create({
  baseURL: config.apiUrl,
});

export function useApiRequest(configBuilder) {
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

        const response = await api.request({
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
    [configBuilder]
  );

  return { request, loading, error };
}
