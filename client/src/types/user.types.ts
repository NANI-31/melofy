import { type UserRole } from "./auth.types";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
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
export interface UserPreferences {
  theme: "light" | "dark";
  language: string;
}
