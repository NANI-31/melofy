import apiClient from "./apiClient";
import type { ApiResponse } from "@/types/api.types";
import type { User } from "@/modules/user/user.types";
import type { Song } from "@/types/music.types";

export const userApi = {
  getProfile: () => apiClient.get<ApiResponse<User>>("/users/me"),

  updateProfile: (data: FormData) =>
    apiClient.put<ApiResponse<User>>("/users/me", data),

  getLikedSongs: () => apiClient.get<ApiResponse<Song[]>>("/users/liked-songs"),

  getHistory: () => apiClient.get<ApiResponse<Song[]>>("/users/history"),
};
