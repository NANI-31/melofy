import {
  UserModel,
  ArtistModel,
  SongModel,
  PlaylistModel,
  UserRole,
  SongStatus,
} from "../../models";
import { ApiError } from "../../utils";
import { PlatformStats, TopArtist, TopSong } from "./admin.types";

class AdminService {
  /* ---------------- USER MODERATION ---------------- */

  async blockUser(userId: string) {
    const user = await UserModel.findById(userId);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    user.isBlocked = true;
    await user.save();
  }

  async unblockUser(userId: string) {
    const user = await UserModel.findById(userId);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    user.isBlocked = false;
    await user.save();
  }

  /* ---------------- ARTIST MODERATION ---------------- */

  async blockArtist(artistId: string) {
    const artist = await ArtistModel.findById(artistId);

    if (!artist) {
      throw new ApiError(404, "Artist not found");
    }

    await UserModel.findByIdAndUpdate(artist.userId, {
      isBlocked: true,
    });
  }

  /* ---------------- SONG MODERATION ---------------- */

  async removeSong(songId: string) {
    const song = await SongModel.findById(songId);

    if (!song) {
      throw new ApiError(404, "Song not found");
    }

    song.status = SongStatus.BLOCKED;
    await song.save();
  }

  /* ---------------- PLATFORM STATS ---------------- */

  async getPlatformStats(): Promise<PlatformStats> {
    const [totalUsers, totalArtists, totalSongs, totalPlaylists] =
      await Promise.all([
        UserModel.countDocuments(),
        ArtistModel.countDocuments(),
        SongModel.countDocuments(),
        PlaylistModel.countDocuments(),
      ]);

    return {
      totalUsers,
      totalArtists,
      totalSongs,
      totalPlaylists,
    };
  }

  async getTopArtists(limit = 5): Promise<TopArtist[]> {
    const artists = await ArtistModel.find()
      .sort({ totalStreams: -1 })
      .limit(limit);

    return artists.map((artist) => ({
      artistId: artist._id.toString(),
      artistName: artist.artistName,
      totalStreams: artist.totalStreams,
    }));
  }

  async getTopSongs(limit = 5): Promise<TopSong[]> {
    const songs = await SongModel.find().sort({ playCount: -1 }).limit(limit);

    return songs.map((song) => ({
      songId: song._id.toString(),
      title: song.title,
      playCount: song.playCount,
    }));
  }
}

export const adminService = new AdminService();
