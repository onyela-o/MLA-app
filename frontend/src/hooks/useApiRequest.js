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

        const response = await api.request({
          method,
          url,
          data,
          params,
          headers,
        });

        return response.data;
      } catch (err) {
        console.error("API request failed:", err);
        setError(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [configBuilder]
  );

  return { request, loading, error };
}

