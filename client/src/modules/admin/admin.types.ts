import type { User } from "@/types/user.types";
import type { Song } from "@/types/music.types";

export interface AdminStats {
  totalUsers: number;
  totalArtists: number;
  totalSongs: number;
  totalStreams: number;
}

export interface AdminState {
  stats: AdminStats | null;
  users: User[];
  songs: Song[];
  loading: boolean;
  error: string | null;
}
