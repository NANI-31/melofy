import { Link } from "react-router-dom";
import { useAuth } from "@/hooks";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-primary bg-background-cream">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold"
          style={{ fontFamily: "var(--font-display)" }}
        >
          MusicFlow
        </Link>

        {/* Navigation */}
        <nav
          className="flex gap-6 text-sm"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <Link className="hover:text-primary" to="/">
            Home
          </Link>
          <Link className="hover:text-primary" to="/search">
            Search
          </Link>
          <Link className="hover:text-primary" to="/playlists">
            Library
          </Link>
        </nav>

        {/* Auth */}
        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">{user?.name}</span>
            <button
              onClick={logout}
              className="px-3 py-1 text-xs rounded bg-primary text-white hover:bg-primary-dark"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="px-4 py-2 text-sm rounded bg-primary text-white"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
