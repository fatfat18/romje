import axios from "axios";
import { supabase } from "../utils/supabase";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "",
  headers: {
    "Content-Type": "application/json",
  },
});

// ── Request interceptor ──────────────────────────────────────────────────────
// Attach the current Supabase access token to every outgoing request.
api.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  return config;
});

// ── Response interceptor ─────────────────────────────────────────────────────
// On 401, attempt one silent token refresh and retry the original request.
// If the refresh also fails, sign the user out.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as typeof error.config & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const { data, error: refreshError } = await supabase.auth.refreshSession();

      if (refreshError || !data.session) {
        await supabase.auth.signOut();
        return Promise.reject(error);
      }

      originalRequest.headers["Authorization"] = `Bearer ${data.session.access_token}`;
      return api(originalRequest);
    }

    return Promise.reject(error);
  },
);

export default api;
