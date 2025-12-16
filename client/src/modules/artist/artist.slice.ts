import {
  createAsyncThunk,
  createSlice,
  type SerializedError,
} from "@reduxjs/toolkit";
import type {
  ArtistState,
  UploadSongPayload,
  UploadAlbumPayload,
} from "./artist.types";
import { artistService } from "./artist.service";

const initialState: ArtistState = {
  stats: null,
  songs: [],
  loading: false,
  error: null,
};

/* ===== THUNKS ===== */

export const fetchArtistStats = createAsyncThunk(
  "artist/fetchStats",
  async () => artistService.fetchStats()
);

export const fetchArtistSongs = createAsyncThunk(
  "artist/fetchSongs",
  async () => artistService.fetchMySongs()
);

export const uploadArtistSong = createAsyncThunk(
  "artist/uploadSong",
  async (payload: UploadSongPayload, { dispatch }) => {
    await artistService.uploadSong(payload);
    dispatch(fetchArtistSongs());
  }
);

export const uploadArtistAlbum = createAsyncThunk(
  "artist/uploadAlbum",
  async (payload: UploadAlbumPayload) => {
    await artistService.uploadAlbum(payload);
  }
);

/* ===== SLICE ===== */

const artistSlice = createSlice({
  name: "artist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchArtistStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(fetchArtistSongs.fulfilled, (state, action) => {
        state.songs = action.payload;
      })
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("artist/") && action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("artist/") &&
          action.type.endsWith("/fulfilled"),
        (state) => {
          state.loading = false;
        }
      )
      .addMatcher(
        (action): action is { type: string; error: SerializedError } =>
          action.type.startsWith("artist/") &&
          action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Artist error";
        }
      );
  },
});

export default artistSlice.reducer;
