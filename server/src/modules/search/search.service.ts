import { SongModel, ArtistModel, PlaylistModel } from "../../models";
import { SearchQuery } from "./search.types";

class SearchService {
  private getPagination(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    return { skip, limit };
  }

  async searchSongs(query: SearchQuery) {
    const { q, genre, artistId, page = 1, limit = 20 } = query;
    const { skip } = this.getPagination(page, limit);

    const filter: any = {
      $text: { $search: q },
      status: "active",
    };

    if (genre) filter.genre = genre;
    if (artistId) filter.artistId = artistId;

    const [items, total] = await Promise.all([
      SongModel.find(filter, { score: { $meta: "textScore" } })
        .sort({ score: { $meta: "textScore" } })
        .skip(skip)
        .limit(limit),
      SongModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }

  async searchArtists(query: SearchQuery) {
    const { q, page = 1, limit = 20 } = query;
    const { skip } = this.getPagination(page, limit);

    const [items, total] = await Promise.all([
      ArtistModel.find(
        { $text: { $search: q } },
        { score: { $meta: "textScore" } }
      )
        .sort({ score: { $meta: "textScore" } })
        .skip(skip)
        .limit(limit),
      ArtistModel.countDocuments({ $text: { $search: q } }),
    ]);

    return { items, total, page, limit };
  }

  async searchPlaylists(query: SearchQuery) {
    const { q, page = 1, limit = 20 } = query;
    const { skip } = this.getPagination(page, limit);

    const [items, total] = await Promise.all([
      PlaylistModel.find({
        $text: { $search: q },
        isPublic: true,
      })
        .skip(skip)
        .limit(limit),
      PlaylistModel.countDocuments({
        $text: { $search: q },
        isPublic: true,
      }),
    ]);

    return { items, total, page, limit };
  }

  async searchAll(query: SearchQuery) {
    const [songs, artists, playlists] = await Promise.all([
      this.searchSongs({ ...query, limit: 5 }),
      this.searchArtists({ ...query, limit: 5 }),
      this.searchPlaylists({ ...query, limit: 5 }),
    ]);

    return {
      songs: songs.items,
      artists: artists.items,
      playlists: playlists.items,
    };
  }
}

export const searchService = new SearchService();
