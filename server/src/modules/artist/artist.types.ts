export interface ArtistOnboardingPayload {
  artistName: string;
  bio?: string;
  profileImage?: string;
}

export interface ArtistDashboard {
  artistId: string;
  artistName: string;
  followersCount: number;
  totalStreams: number;
  totalSongs: number;
  totalAlbums: number;
}
