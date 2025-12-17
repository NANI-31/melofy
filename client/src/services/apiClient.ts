import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { storage } from "@/utils/storage";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_LOCAL_URL,
  withCredentials: true,
  timeout: 15000,
});

/* ===== REQUEST INTERCEPTOR ===== */
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = storage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ===== RESPONSE INTERCEPTOR ===== */
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // Token expired / unauthorized
    if (error.response?.status === 401) {
      storage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
