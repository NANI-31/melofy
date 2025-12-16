import {
  createAsyncThunk,
  createSlice,
  type SerializedError,
} from "@reduxjs/toolkit";
import type { UserState, UpdateProfilePayload } from "./user.types";
import { userService } from "./user.service";

const initialState: UserState = {
  profile: null,
  likedSongs: [],
  history: [],
  loading: false,
  error: null,
};

/* ===== THUNKS ===== */

export const fetchUserProfile = createAsyncThunk(
  "user/fetchProfile",
  async () => userService.getProfile()
);

export const updateUserProfile = createAsyncThunk(
  "user/updateProfile",
  async (payload: UpdateProfilePayload) => userService.updateProfile(payload)
);

export const fetchLikedSongs = createAsyncThunk(
  "user/fetchLikedSongs",
  async () => userService.getLikedSongs()
);

export const fetchHistory = createAsyncThunk("user/fetchHistory", async () =>
  userService.getHistory()
);

/* ===== SLICE ===== */

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUserState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(fetchLikedSongs.fulfilled, (state, action) => {
        state.likedSongs = action.payload;
      })
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.history = action.payload;
      })
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("user/") && action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action): action is { type: string } =>
          action.type.startsWith("user/") && action.type.endsWith("/fulfilled"),
        (state) => {
          state.loading = false;
        }
      )
      .addMatcher(
        (action): action is { type: string; error: SerializedError } =>
          action.type.startsWith("user/") && action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "User error";
        }
      );
  },
});

export const { clearUserState } = userSlice.actions;
export default userSlice.reducer;
