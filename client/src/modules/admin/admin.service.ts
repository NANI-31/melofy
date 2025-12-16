import { adminApi } from "@/services/admin.api";
import type { AdminStats } from "./admin.types";
import type { User } from "@/types/user.types";
import type { Song } from "@/types/music.types";

export const adminService = {
  async fetchStats(): Promise<AdminStats> {
    const res = await adminApi.getStats();
    return res.data.data;
  },

  async fetchUsers(): Promise<User[]> {
    const res = await adminApi.getUsers();
    return res.data.data;
  },

  async blockUser(userId: string): Promise<void> {
    await adminApi.blockUser(userId);
  },

  async fetchSongs(): Promise<Song[]> {
    const res = await adminApi.getSongs();
    return res.data.data;
  },

  async deleteSong(songId: string): Promise<void> {
    await adminApi.deleteSong(songId);
  },
};
