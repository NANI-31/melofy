import {
  ArtistModel,
  UserModel,
  SongModel,
  AlbumModel,
  UserRole,
} from "../../models";
import { ApiError } from "../../utils";
import { ArtistOnboardingPayload, ArtistDashboard } from "./artist.types";

class ArtistService {
  async onboardArtist(userId: string, payload: ArtistOnboardingPayload) {
    const existingArtist = await ArtistModel.findOne({ userId });

    if (existingArtist) {
      throw new ApiError(409, "Artist profile already exists");
    }

    const artist = await ArtistModel.create({
      userId,
      artistName: payload.artistName,
      bio: payload.bio,
      profileImage: payload.profileImage,
    });

    // Update user role to ARTIST
    await UserModel.findByIdAndUpdate(userId, {
      role: UserRole.ARTIST,
    });

    return artist;
  }

  async getDashboard(userId: string): Promise<ArtistDashboard> {
    const artist = await ArtistModel.findOne({ userId });

    if (!artist) {
      throw new ApiError(404, "Artist profile not found");
    }

    const totalSongs = await SongModel.countDocuments({
      artistId: artist._id,
    });

    const totalAlbums = await AlbumModel.countDocuments({
      artistId: artist._id,
    });

    return {
      artistId: artist._id.toString(),
      artistName: artist.artistName,
      followersCount: artist.followersCount,
      totalStreams: artist.totalStreams,
      totalSongs,
      totalAlbums,
    };
  }
}

export const artistService = new ArtistService();
