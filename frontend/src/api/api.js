// -----------------------------------------------------------------------------
// Shared Axios instance for *all* requests to your Spring-Boot backend.
//
// - Request interceptor
//     – Runs just before every Axios call.
//     – Asks Firebase for the user’s **current** ID-token and, if present,
//       sets it into  Authorization: Bearer <token>  (what Spring expects).
//
//   auth.currentUser.getIdToken() (from Firebase SDK):
//     - If the cached JWT is still valid, it returns that token instantly.
//     - If the token is about to expire, Firebase refreshes it and then returns the fresh one.
// -----------------------------------------------------------------------------

import axios from "axios";
import { auth } from "../firebase";

// Create an Axios client whose base URL matches the Nginx route
const api = axios.create({
  baseURL: "/auth",
});

// Attach the ID-token (if any) before every request.
api.interceptors.request.use(async (config) => {
  const token = await auth.currentUser?.getIdToken();
  if (token) {                                        // may be null if logged-out, we skip
    config.headers.Authorization = `Bearer ${token}`; // the format backend (Spring) expects
  }
  return config;
});

export default api;
