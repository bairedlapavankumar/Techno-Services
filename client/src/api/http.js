import axios from "axios";

const rawBaseUrl = import.meta.env.VITE_API_URL ? String(import.meta.env.VITE_API_URL).trim() : "";
export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

export const TOKEN_STORAGE_KEY = "techno_admin_token";

const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json"
  }
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getApiErrorMessage(err, fallback = "Unable to reach the server. Please try again.") {
  if (err?.response?.data?.error) {
    return err.response.data.error;
  }
  if (err?.code === "ECONNABORTED") {
    return "Request timed out. The server may be waking up—please retry.";
  }
  if (err?.message) {
    return err.message;
  }
  return fallback;
}

export default http;
