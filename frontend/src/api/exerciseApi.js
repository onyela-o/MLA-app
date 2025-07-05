// api/exerciseApi.js
import axios from "axios";
import { auth } from "../firebase";

const exerciseApi = axios.create({ baseURL: "/exercises" });

exerciseApi.interceptors.request.use(async (config) => {
  const token = await auth.currentUser?.getIdToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default exerciseApi;
