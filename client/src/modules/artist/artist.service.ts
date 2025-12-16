import { artistApi } from "@/services/artist.api";
import type { Song } from "@/types/music.types";
import type {
  ArtistStats,
  UploadSongPayload,
  UploadAlbumPayload,
} from "./artist.types";

export const artistService = {
  async fetchStats(): Promise<ArtistStats> {
    const res = await artistApi.getStats();
    return res.data.data;
  },

  async fetchMySongs(): Promise<Song[]> {
    const res = await artistApi.getMySongs();
    return res.data.data;
  },

  async uploadSong(payload: UploadSongPayload): Promise<Song> {
    const formData = new FormData();
    formData.append("title", payload.title);
    formData.append("genre", payload.genre);
    formData.append("audio", payload.audioFile);
    formData.append("cover", payload.coverImage);

    const res = await artistApi.uploadSong(formData);
    return res.data.data;
  },

  async uploadAlbum(payload: UploadAlbumPayload): Promise<void> {
    const formData = new FormData();
    formData.append("title", payload.title);
    formData.append("releaseDate", payload.releaseDate);
    formData.append("cover", payload.coverImage);

    await artistApi.uploadAlbum(formData);
  },
};
