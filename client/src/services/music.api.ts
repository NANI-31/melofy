import apiClient from "./apiClient";

export const musicApi = {
  getSongs: () => apiClient.get("/music/songs"),
};
