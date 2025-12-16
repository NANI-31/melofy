import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },
  },
});

export const { setUsers } = adminSlice.actions;
export default adminSlice.reducer;
