import apiClient from "./apiClient";
import type { ApiResponse } from "@/types/api.types";
import type { Playlist } from "@/modules/playlist/playlist.types";

export const playlistApi = {
  getMyPlaylists: () => apiClient.get<ApiResponse<Playlist[]>>("/playlists"),

  getPlaylist: (id: string) =>
    apiClient.get<ApiResponse<Playlist>>(`/playlists/${id}`),

  createPlaylist: (name: string) =>
    apiClient.post<ApiResponse<Playlist>>("/playlists", { name }),

  addSong: (playlistId: string, songId: string) =>
    apiClient.post<ApiResponse<null>>(`/playlists/${playlistId}/songs`, {
      songId,
    }),

  removeSong: (playlistId: string, songId: string) =>
    apiClient.delete<ApiResponse<null>>(
      `/playlists/${playlistId}/songs/${songId}`
    ),
};
