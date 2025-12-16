import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  songs: [],
};

const artistSlice = createSlice({
  name: "artist",
  initialState,
  reducers: {
    setSongs: (state, action) => {
      state.songs = action.payload;
    },
  },
});

export const { setSongs } = artistSlice.actions;
export default artistSlice.reducer;
