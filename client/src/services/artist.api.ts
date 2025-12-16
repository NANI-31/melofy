import apiClient from "./apiClient";
import type { ApiResponse } from "@/types/api.types";
import type { Song } from "@/types/music.types";
import type { ArtistStats } from "@/modules/artist/artist.types";

export const artistApi = {
  uploadSong: (data: FormData) =>
    apiClient.post<ApiResponse<Song>>("/artist/songs", data),

  getMySongs: () => apiClient.get<ApiResponse<Song[]>>("/artist/songs"),

  getStats: () => apiClient.get<ApiResponse<ArtistStats>>("/artist/stats"),

  uploadAlbum: (data: FormData) =>
    apiClient.post<ApiResponse<null>>("/artist/albums", data),
};
