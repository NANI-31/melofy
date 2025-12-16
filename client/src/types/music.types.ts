export interface Song {
  _id: string;
  title: string;
  artistId: string;
  artistName: string;
  albumId?: string;
  genre?: string;
  duration: number;
  coverImage: string;
  audioUrl: string;
  liked?: boolean;
  playCount: number;
}

export interface Album {
  _id: string;
  title: string;
  artistId: string;
  artistName: string;
  coverImage: string;
  releaseDate: string;
}

export interface Artist {
  _id: string;
  name: string;
  avatar: string;
  followers: number;
}
