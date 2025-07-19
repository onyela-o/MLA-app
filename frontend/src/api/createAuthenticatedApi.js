import axios from "axios";
import { auth } from "../firebase";

/**
 * Creates an Axios instance with Firebase Auth token attached to all requests.
 *
 * This Axios client:
 * - Sets baseURL to the matches Nginx route for backend service
 * - Adds a Firebase ID token to Authorization headers (if available)
 * - Uses `auth.currentUser.getIdToken()` which:
 *    - Returns cached token if valid
 *    - Automatically refreshes it if expired
 * @param {string} baseURL - The base URL for the backend service (e.g. "/auth", "/activities")
 * @returns {AxiosInstance} - Authenticated Axios instance
 */

export const createAuthenticatedApi = (baseURL) => {
  const api = axios.create({ baseURL });

  api.interceptors.request.use(
    async (config) => {
      const user = auth.currentUser;

      if (!user) {
        console.warn("[API] No authenticated user. Cannot attach token.");
        return config;
      }

      try {
        const token = await user.getIdToken();
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
        console.log("[API] Authorization header attached");
      } catch (tokenError) {
        console.error("[API] Failed to get ID token:", tokenError);
      }

      return config;
    },
    (error) => {
      console.error(`[API] Request interceptor error for ${baseURL}:`, error);
      return Promise.reject(error);
    }
  );

  return api;
};
