export const ROUTES = {
  /* PUBLIC */
  HOME: "/",
  SEARCH: "/search",

  /* AUTH */
  LOGIN: "/login",
  REGISTER: "/register",

  /* USER */
  PROFILE: "/profile",
  LIKED_SONGS: "/liked-songs",
  HISTORY: "/history",
  PLAYLISTS: "/playlists",
  CREATE_PLAYLIST: "/playlists/create",
  PLAYLIST_DETAILS: "/playlists/:id",

  /* ARTIST */
  ARTIST_DASHBOARD: "/artist/dashboard",
  ARTIST_UPLOAD_SONG: "/artist/upload-song",
  ARTIST_UPLOAD_ALBUM: "/artist/upload-album",
  ARTIST_MY_SONGS: "/artist/my-songs",

  /* ADMIN */
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_USERS: "/admin/users",
  ADMIN_SONGS: "/admin/songs",
} as const;
