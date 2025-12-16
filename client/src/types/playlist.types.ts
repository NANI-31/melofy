import { type Song } from "./music.types";

export interface Playlist {
  _id: string;
  name: string;
  ownerId: string;
  songs: Song[];
  isPublic: boolean;
  createdAt: string;
}

export interface CreatePlaylistPayload {
  name: string;
}
