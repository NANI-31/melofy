import apiClient from "./apiClient";

export const authApi = {
  login: (data: any) => apiClient.post("/auth/login", data),
};
