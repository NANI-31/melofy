export interface CreatePlaylistPayload {
  name: string;
  isPublic?: boolean;
}

export interface UpdatePlaylistPayload {
  name?: string;
  isPublic?: boolean;
}

export interface PlaylistResponse {
  id: string;
  name: string;
  ownerId: string;
  isPublic: boolean;
  songs: string[];
  createdAt: Date;
}
