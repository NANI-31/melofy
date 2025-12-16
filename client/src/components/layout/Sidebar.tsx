import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks";
import { type NavItem } from "./layout.types";

const Sidebar = () => {
  const { user } = useAuth();

  const navItems: NavItem[] = [
    { label: "Home", path: "/" },
    { label: "Search", path: "/search" },
    { label: "Playlists", path: "/playlists" },
    { label: "Liked Songs", path: "/liked", role: "user" },
    { label: "Artist Studio", path: "/artist/dashboard", role: "artist" },
    { label: "Upload Album", path: "/artist/upload-album", role: "artist" },
    { label: "Admin Panel", path: "/admin", role: "admin" },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-[var(--color-primary)] p-6 hidden md:block">
      <nav
        className="flex flex-col gap-4 text-sm"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {navItems.map((item) => {
          if (item.role && item.role !== user?.role) return null;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded px-3 py-2 ${
                  isActive
                    ? "bg-[var(--color-primary)] text-white"
                    : "hover:text-[var(--color-primary)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
