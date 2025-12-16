import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { SearchState, SearchTab } from "./search.types";
import { searchService } from "./search.service";

const initialState: SearchState = {
  query: "",
  activeTab: "songs",
  results: {
    songs: [],
    artists: [],
    albums: [],
  },
  loading: false,
  error: null,
};

/* ===== THUNK ===== */

export const searchAll = createAsyncThunk(
  "search/query",
  async (query: string) => {
    return await searchService.search(query);
  }
);

/* ===== SLICE ===== */

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },

    setActiveTab(state, action: PayloadAction<SearchTab>) {
      state.activeTab = action.payload;
    },

    clearSearch(state) {
      state.query = "";
      state.results = initialState.results;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchAll.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchAll.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(searchAll.rejected, (state) => {
        state.loading = false;
        state.error = "Search failed";
      });
  },
});

export const { setQuery, setActiveTab, clearSearch } = searchSlice.actions;

export default searchSlice.reducer;
