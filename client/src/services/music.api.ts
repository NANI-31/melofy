import apiClient from "./apiClient";
import type { ApiResponse, PaginatedResponse } from "@/types/api.types";
import type { Song, Album, Artist } from "@/types/music.types";
import type { SearchResults } from "@/modules/search/search.types";

export const musicApi = {
  getSongs: (params?: { page?: number; limit?: number }) =>
    apiClient.get<ApiResponse<PaginatedResponse<Song>>>("/songs", { params }),

  getSongById: (id: string) => apiClient.get<ApiResponse<Song>>(`/songs/${id}`),

  streamSongUrl: (id: string) =>
    `${import.meta.env.VITE_API_URL}/songs/${id}/stream`,

  getAlbums: () => apiClient.get<ApiResponse<Album[]>>("/albums"),

  getArtists: () => apiClient.get<ApiResponse<Artist[]>>("/artists"),

  search: (query: string) =>
    apiClient.get<ApiResponse<SearchResults>>("/search", { params: { query } }),

  likeSong: (songId: string) =>
    apiClient.post<ApiResponse<null>>(`/songs/${songId}/like`),

  unlikeSong: (songId: string) =>
    apiClient.delete<ApiResponse<null>>(`/songs/${songId}/like`),
};
