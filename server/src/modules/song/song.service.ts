import { SongModel, ArtistModel } from "../../models";
import { ApiError } from "../../utils";
import { UploadSongPayload } from "./song.types";

class SongService {
  async uploadSong(
    artistUserId: string,
    payload: UploadSongPayload,
    audioUrl: string
  ) {
    const artist = await ArtistModel.findOne({ userId: artistUserId });

    if (!artist) {
      throw new ApiError(403, "Artist profile not found");
    }

    const song = await SongModel.create({
      title: payload.title,
      genre: payload.genre,
      duration: payload.duration,
      artistId: artist._id,
      audioUrl,
    });

    return song;
  }

  async incrementPlayCount(songId: string) {
    await SongModel.findByIdAndUpdate(songId, {
      $inc: { playCount: 1 },
    });
  }
}

export const songService = new SongService();
