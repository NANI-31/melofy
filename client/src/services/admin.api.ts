import apiClient from "./apiClient";
import type { ApiResponse } from "@/types/api.types";
import type { User } from "@/types/user.types";
import type { Song } from "@/types/music.types";
import type { AdminStats } from "@/modules/admin/admin.types";

export const adminApi = {
  getStats: () => apiClient.get<ApiResponse<AdminStats>>("/admin/stats"),

  getUsers: () => apiClient.get<ApiResponse<User[]>>("/admin/users"),

  blockUser: (userId: string) =>
    apiClient.post<ApiResponse<null>>(`/admin/users/${userId}/block`),

  getSongs: () => apiClient.get<ApiResponse<Song[]>>("/admin/songs"),

  deleteSong: (songId: string) =>
    apiClient.delete<ApiResponse<null>>(`/admin/songs/${songId}`),
};
