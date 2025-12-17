import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { ROUTES } from "./routePaths";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import type { UserRole } from "@/modules/auth/auth.types";
import type { JSX } from "react";
/* ===== LAZY IMPORTS ===== */

/* Public */
const Home = lazy(() => import("@/modules/user/pages/Home"));
const Search = lazy(() => import("@/modules/search/pages/Search"));

/* Auth */
const Login = lazy(() => import("@/modules/auth/pages/Login"));
const Register = lazy(() => import("@/modules/auth/pages/Register"));

/* User */
const Profile = lazy(() => import("@/modules/user/pages/Profile"));
const LikedSongs = lazy(() => import("@/modules/user/pages/LikedSongs"));
const History = lazy(() => import("@/modules/user/pages/History"));

/* Playlist */
const Playlists = lazy(() => import("@/modules/playlist/pages/Playlists"));
const PlaylistDetails = lazy(
  () => import("@/modules/playlist/pages/PlaylistDetails")
);
const CreatePlaylist = lazy(
  () => import("@/modules/playlist/pages/CreatePlaylist")
);

/* Artist */
const ArtistDashboard = lazy(
  () => import("@/modules/artist/pages/ArtistDashboard")
);
const UploadSong = lazy(() => import("@/modules/artist/pages/UploadSong"));
const UploadAlbum = lazy(() => import("@/modules/artist/pages/UploadAlbum"));
const MySongs = lazy(() => import("@/modules/artist/pages/MySongs"));

/* Admin */
const AdminDashboard = lazy(
  () => import("@/modules/admin/pages/AdminDashboard")
);
const ManageUsers = lazy(() => import("@/modules/admin/pages/ManageUsers"));
const ManageSongs = lazy(() => import("@/modules/admin/pages/ManageSongs"));

interface AppRoute {
  path: string;
  element: JSX.Element;
  protected?: boolean;
  roles?: UserRole[];
}
const routeConfig: AppRoute[] = [
  /* Public */
  { path: ROUTES.HOME, element: <Home /> },
  { path: ROUTES.SEARCH, element: <Search /> },
  { path: ROUTES.LOGIN, element: <Login /> },
  { path: ROUTES.REGISTER, element: <Register /> },

  /* User */
  { path: ROUTES.PROFILE, element: <Profile />, protected: true },
  { path: ROUTES.LIKED_SONGS, element: <LikedSongs />, protected: true },
  { path: ROUTES.HISTORY, element: <History />, protected: true },

  /* Playlist */
  { path: ROUTES.PLAYLISTS, element: <Playlists />, protected: true },
  {
    path: ROUTES.CREATE_PLAYLIST,
    element: <CreatePlaylist />,
    protected: true,
  },
  {
    path: ROUTES.PLAYLIST_DETAILS,
    element: <PlaylistDetails />,
    protected: true,
  },

  /* Artist */
  {
    path: ROUTES.ARTIST_DASHBOARD,
    element: <ArtistDashboard />,
    protected: true,
    roles: ["artist"],
  },
  {
    path: ROUTES.ARTIST_UPLOAD_SONG,
    element: <UploadSong />,
    protected: true,
    roles: ["artist"],
  },
  {
    path: ROUTES.ARTIST_UPLOAD_ALBUM,
    element: <UploadAlbum />,
    protected: true,
    roles: ["artist"],
  },
  {
    path: ROUTES.ARTIST_MY_SONGS,
    element: <MySongs />,
    protected: true,
    roles: ["artist"],
  },

  /* Admin */
  {
    path: ROUTES.ADMIN_DASHBOARD,
    element: <AdminDashboard />,
    protected: true,
    roles: ["admin"],
  },
  {
    path: ROUTES.ADMIN_USERS,
    element: <ManageUsers />,
    protected: true,
    roles: ["admin"],
  },
  {
    path: ROUTES.ADMIN_SONGS,
    element: <ManageSongs />,
    protected: true,
    roles: ["admin"],
  },
];

const AppRoutes = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Routes>
        {routeConfig.map(({ path, element, protected: isProtected, roles }) => {
          let routeElement = element;

          if (roles) {
            routeElement = (
              <RoleRoute allowedRoles={roles}>{routeElement}</RoleRoute>
            );
          }

          if (isProtected) {
            routeElement = <ProtectedRoute>{routeElement}</ProtectedRoute>;
          }

          return <Route key={path} path={path} element={routeElement} />;
        })}
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
