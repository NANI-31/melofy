import { userApi } from "@/services/user.api";
import type { User, UpdateProfilePayload } from "./user.types";
import type { Song } from "@/types/music.types";

export const userService = {
  async getProfile(): Promise<User> {
    const res = await userApi.getProfile();
    return res.data.data;
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<User> {
    const formData = new FormData();
    formData.append("name", payload.name);
    if (payload.avatar) {
      formData.append("avatar", payload.avatar);
    }

    const res = await userApi.updateProfile(formData);
    return res.data.data;
  },

  async getLikedSongs(): Promise<Song[]> {
    const res = await userApi.getLikedSongs();
    return res.data.data;
  },

  async getHistory(): Promise<Song[]> {
    const res = await userApi.getHistory();
    return res.data.data;
  },
};
