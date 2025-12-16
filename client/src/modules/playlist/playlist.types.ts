import type { Song } from "@/types/music.types";

export interface Playlist {
  _id: string;
  name: string;
  ownerId: string;
  songs: Song[];
  isPublic: boolean;
  createdAt: string;
}

export interface PlaylistState {
  playlists: Playlist[];
  currentPlaylist: Playlist | null;
  loading: boolean;
  error: string | null;
}

export interface CreatePlaylistPayload {
  name: string;
}

export interface AddSongPayload {
  playlistId: string;
  songId: string;
}
