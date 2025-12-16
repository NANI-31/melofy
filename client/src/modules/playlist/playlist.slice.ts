import {
  createAsyncThunk,
  createSlice,
  type SerializedError,
} from "@reduxjs/toolkit";
import type {
  PlaylistState,
  CreatePlaylistPayload,
  AddSongPayload,
} from "./playlist.types";
import { playlistService } from "./playlist.service";

const initialState: PlaylistState = {
  playlists: [],
  currentPlaylist: null,
  loading: false,
  error: null,
};

/* ===== THUNKS ===== */

export const fetchPlaylists = createAsyncThunk("playlist/fetchAll", async () =>
  playlistService.getMyPlaylists()
);

export const fetchPlaylistById = createAsyncThunk(
  "playlist/fetchById",
  async (id: string) => playlistService.getPlaylistById(id)
);

export const createPlaylist = createAsyncThunk(
  "playlist/create",
  async (payload: CreatePlaylistPayload, { dispatch }) => {
    const playlist = await playlistService.createPlaylist(payload);
    dispatch(fetchPlaylists());
    return playlist;
  }
);

export const addSongToPlaylist = createAsyncThunk(
  "playlist/addSong",
  async ({ playlistId, songId }: AddSongPayload, { dispatch }) => {
    await playlistService.addSong(playlistId, songId);
    dispatch(fetchPlaylistById(playlistId));
  }
);

export const removeSongFromPlaylist = createAsyncThunk(
  "playlist/removeSong",
  async ({ playlistId, songId }: AddSongPayload, { dispatch }) => {
    await playlistService.removeSong(playlistId, songId);
    dispatch(fetchPlaylistById(playlistId));
  }
);

/* ===== SLICE ===== */

const playlistSlice = createSlice({
  name: "playlist",
  initialState,
  reducers: {
    clearCurrentPlaylist(state) {
      state.currentPlaylist = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlaylists.fulfilled, (state, action) => {
        state.playlists = action.payload;
      })
      .addCase(fetchPlaylistById.fulfilled, (state, action) => {
        state.currentPlaylist = action.payload;
      })
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("playlist/") &&
          action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("playlist/") &&
          action.type.endsWith("/fulfilled"),
        (state) => {
          state.loading = false;
        }
      )
      .addMatcher(
        (action): action is { type: string; error: SerializedError } =>
          action.type.startsWith("playlist/") &&
          action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Playlist error";
        }
      );
  },
});

export const { clearCurrentPlaylist } = playlistSlice.actions;
export default playlistSlice.reducer;
