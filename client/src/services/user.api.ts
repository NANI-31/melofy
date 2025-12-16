import apiClient from "./apiClient";

export const userApi = {
  getProfile: () => apiClient.get("/user/profile"),
};
