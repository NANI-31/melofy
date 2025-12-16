import { playlistApi } from "@/services/playlist.api";
import type { Playlist, CreatePlaylistPayload } from "./playlist.types";

export const playlistService = {
  async getMyPlaylists(): Promise<Playlist[]> {
    const res = await playlistApi.getMyPlaylists();
    return res.data.data;
  },

  async getPlaylistById(id: string): Promise<Playlist> {
    const res = await playlistApi.getPlaylist(id);
    return res.data.data;
  },

  async createPlaylist(payload: CreatePlaylistPayload): Promise<Playlist> {
    const res = await playlistApi.createPlaylist(payload.name);
    return res.data.data;
  },

  async addSong(playlistId: string, songId: string): Promise<void> {
    await playlistApi.addSong(playlistId, songId);
  },

  async removeSong(playlistId: string, songId: string): Promise<void> {
    await playlistApi.removeSong(playlistId, songId);
  },
};
