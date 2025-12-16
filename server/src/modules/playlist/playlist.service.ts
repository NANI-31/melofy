import { PlaylistModel, SongModel } from "../../models";
import { ApiError } from "../../utils";
import {
  CreatePlaylistPayload,
  UpdatePlaylistPayload,
  PlaylistResponse,
} from "./playlist.types";

class PlaylistService {
  async createPlaylist(
    userId: string,
    payload: CreatePlaylistPayload
  ): Promise<PlaylistResponse> {
    const playlist = await PlaylistModel.create({
      name: payload.name,
      ownerId: userId,
      isPublic: payload.isPublic ?? false,
      songs: [],
    });

    return this.mapPlaylist(playlist);
  }

  async getMyPlaylists(userId: string): Promise<PlaylistResponse[]> {
    const playlists = await PlaylistModel.find({ ownerId: userId });
    return playlists.map(this.mapPlaylist);
  }

  async getPublicPlaylist(playlistId: string): Promise<PlaylistResponse> {
    const playlist = await PlaylistModel.findOne({
      _id: playlistId,
      isPublic: true,
    });

    if (!playlist) {
      throw new ApiError(404, "Playlist not found");
    }

    return this.mapPlaylist(playlist);
  }

  async updatePlaylist(
    userId: string,
    playlistId: string,
    payload: UpdatePlaylistPayload
  ): Promise<PlaylistResponse> {
    const playlist = await PlaylistModel.findById(playlistId);

    if (!playlist) {
      throw new ApiError(404, "Playlist not found");
    }

    if (playlist.ownerId.toString() !== userId) {
      throw new ApiError(403, "Not allowed to edit this playlist");
    }

    if (payload.name !== undefined) {
      playlist.name = payload.name;
    }

    if (payload.isPublic !== undefined) {
      playlist.isPublic = payload.isPublic;
    }

    await playlist.save();

    return this.mapPlaylist(playlist);
  }

  async deletePlaylist(userId: string, playlistId: string): Promise<void> {
    const playlist = await PlaylistModel.findById(playlistId);

    if (!playlist) {
      throw new ApiError(404, "Playlist not found");
    }

    if (playlist.ownerId.toString() !== userId) {
      throw new ApiError(403, "Not allowed to delete this playlist");
    }

    await playlist.deleteOne();
  }

  async addSong(
    userId: string,
    playlistId: string,
    songId: string
  ): Promise<PlaylistResponse> {
    const playlist = await PlaylistModel.findById(playlistId);

    if (!playlist) {
      throw new ApiError(404, "Playlist not found");
    }

    if (playlist.ownerId.toString() !== userId) {
      throw new ApiError(403, "Not allowed");
    }

    const songExists = await SongModel.exists({ _id: songId });
    if (!songExists) {
      throw new ApiError(404, "Song not found");
    }

    if (!playlist.songs.includes(songId as any)) {
      playlist.songs.push(songId as any);
      await playlist.save();
    }

    return this.mapPlaylist(playlist);
  }

  async removeSong(
    userId: string,
    playlistId: string,
    songId: string
  ): Promise<PlaylistResponse> {
    const playlist = await PlaylistModel.findById(playlistId);

    if (!playlist) {
      throw new ApiError(404, "Playlist not found");
    }

    if (playlist.ownerId.toString() !== userId) {
      throw new ApiError(403, "Not allowed");
    }

    playlist.songs = playlist.songs.filter((id) => id.toString() !== songId);

    await playlist.save();

    return this.mapPlaylist(playlist);
  }

  private mapPlaylist(playlist: any): PlaylistResponse {
    return {
      id: playlist._id.toString(),
      name: playlist.name,
      ownerId: playlist.ownerId.toString(),
      isPublic: playlist.isPublic,
      songs: playlist.songs.map((id: any) => id.toString()),
      createdAt: playlist.createdAt,
    };
  }
}

export const playlistService = new PlaylistService();
