import apiClient from "@/services/apiClient";
import type { User, UpdateProfilePayload } from "./user.types";

export const userService = {
  async getProfile(): Promise<User> {
    const res = await apiClient.get("/users/me");
    return res.data.data;
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<User> {
    const formData = new FormData();
    formData.append("name", payload.name);
    if (payload.avatar) {
      formData.append("avatar", payload.avatar);
    }

    const res = await apiClient.put("/users/me", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data.data;
  },

  async getLikedSongs(): Promise<string[]> {
    const res = await apiClient.get("/users/liked-songs");
    return res.data.data;
  },

  async getHistory(): Promise<string[]> {
    const res = await apiClient.get("/users/history");
    return res.data.data;
  },
};
