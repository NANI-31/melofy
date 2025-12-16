export interface PlatformStats {
  totalUsers: number;
  totalArtists: number;
  totalSongs: number;
  totalPlaylists: number;
}

export interface TopArtist {
  artistId: string;
  artistName: string;
  totalStreams: number;
}

export interface TopSong {
  songId: string;
  title: string;
  playCount: number;
}
