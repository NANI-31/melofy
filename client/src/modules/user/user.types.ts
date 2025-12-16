export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "artist" | "admin";
  avatar?: string;
  createdAt: string;
}

export interface UserState {
  profile: User | null;
  likedSongs: string[];
  history: string[];
  isLoading: boolean;
  error: string | null;
}

export interface UpdateProfilePayload {
  name: string;
  avatar?: File;
}
