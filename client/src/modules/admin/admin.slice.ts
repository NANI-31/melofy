import {
  createAsyncThunk,
  createSlice,
  type SerializedError,
} from "@reduxjs/toolkit";
import type { AdminState } from "./admin.types";
import { adminService } from "./admin.service";

const initialState: AdminState = {
  stats: null,
  users: [],
  songs: [],
  loading: false,
  error: null,
};

/* ===== THUNKS ===== */

export const fetchAdminStats = createAsyncThunk("admin/fetchStats", async () =>
  adminService.fetchStats()
);

export const fetchAdminUsers = createAsyncThunk("admin/fetchUsers", async () =>
  adminService.fetchUsers()
);

export const blockAdminUser = createAsyncThunk(
  "admin/blockUser",
  async (userId: string, { dispatch }) => {
    await adminService.blockUser(userId);
    dispatch(fetchAdminUsers());
  }
);

export const fetchAdminSongs = createAsyncThunk("admin/fetchSongs", async () =>
  adminService.fetchSongs()
);

export const deleteAdminSong = createAsyncThunk(
  "admin/deleteSong",
  async (songId: string, { dispatch }) => {
    await adminService.deleteSong(songId);
    dispatch(fetchAdminSongs());
  }
);

/* ===== SLICE ===== */

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(fetchAdminSongs.fulfilled, (state, action) => {
        state.songs = action.payload;
      })
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("admin/") && action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("admin/") &&
          action.type.endsWith("/fulfilled"),
        (state) => {
          state.loading = false;
        }
      )
      .addMatcher(
        (action): action is { type: string; error: SerializedError } =>
          action.type.startsWith("admin/") && action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Admin error";
        }
      );
  },
});

export default adminSlice.reducer;
