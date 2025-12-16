import { combineReducers } from "@reduxjs/toolkit";

/* Feature reducers */
import authReducer from "@/modules/auth/auth.slice";
import userReducer from "@/modules/user/user.slice";
import playerReducer from "@/modules/player/player.slice";
import playlistReducer from "@/modules/playlist/playlist.slice";
import searchReducer from "@/modules/search/search.slice";
import artistReducer from "@/modules/artist/artist.slice";
import adminReducer from "@/modules/admin/admin.slice";

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  player: playerReducer,
  playlist: playlistReducer,
  search: searchReducer,
  artist: artistReducer,
  admin: adminReducer,
});

export default rootReducer;

// export type RootState = ReturnType<typeof rootReducer>;
