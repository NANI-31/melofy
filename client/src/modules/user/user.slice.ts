import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { UserState, UpdateProfilePayload } from "./user.types";
import { userService } from "./user.service";

const initialState: UserState = {
  profile: null,
  likedSongs: [],
  history: [],
  isLoading: false,
  error: null,
};

export const fetchUserProfile = createAsyncThunk(
  "user/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await userService.getProfile();
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "user/updateProfile",
  async (payload: UpdateProfilePayload, { rejectWithValue }) => {
    try {
      return await userService.updateProfile(payload);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

export const fetchLikedSongs = createAsyncThunk(
  "user/fetchLikedSongs",
  async () => await userService.getLikedSongs()
);

export const fetchHistory = createAsyncThunk(
  "user/fetchHistory",
  async () => await userService.getHistory()
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logoutUser: (state) => {
      state.profile = null;
      state.likedSongs = [];
      state.history = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.error = action.payload as string;
        state.isLoading = false;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(fetchLikedSongs.fulfilled, (state, action) => {
        state.likedSongs = action.payload;
      })
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.history = action.payload;
      });
  },
});

export const { logoutUser } = userSlice.actions;
export default userSlice.reducer;
