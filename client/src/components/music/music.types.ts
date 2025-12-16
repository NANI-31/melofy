export interface Song {
  _id: string;
  title: string;
  artistId: string;
  artistName: string;
  duration: number;
  coverImage: string;
  audioUrl: string;
}

export interface Album {
  _id: string;
  title: string;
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
