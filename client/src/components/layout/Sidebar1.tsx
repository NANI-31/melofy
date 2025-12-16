import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Search,
  Library,
  Heart,
  PlusSquare,
  LogOut,
  AudioWaveform,
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  // Placeholder for user auth state - normally from Redux/Context
  const user = { name: "User Name", isAuthenticated: true };

  const handleLogout = () => {
    // Dispatch logout action here
    navigate("/auth/login");
  };

  return (
    <aside className="w-[240px] h-screen bg-[#FDF6F0] flex flex-col border-r border-[#E5DACE] font-['Manrope'] sticky top-0">
      {/* 1. Header & Logo */}
      <div className="h-20 flex items-center px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#E5DACE] rounded-full flex items-center justify-center">
            <AudioWaveform className="text-[#8B7355]" size={16} />
          </div>
          <span className="font-['Playfair_Display'] text-xl font-bold text-[#4A3B2C] tracking-tight">
            SoundBath
          </span>
        </div>
      </div>

      {/* 2. Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-8">
        {/* Primary Links */}
        <div className="space-y-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
               ${
                 isActive
                   ? "bg-[#E5DACE] text-[#4A3B2C] font-semibold"
                   : "text-[#666] hover:bg-[#FAF3E0] hover:text-[#4A3B2C]"
               }`
            }
          >
            <Home size={20} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
               ${
                 isActive
                   ? "bg-[#E5DACE] text-[#4A3B2C] font-semibold"
                   : "text-[#666] hover:bg-[#FAF3E0] hover:text-[#4A3B2C]"
               }`
            }
          >
            <Search size={20} />
            <span>Search</span>
          </NavLink>

          <NavLink
            to="/library"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
               ${
                 isActive
                   ? "bg-[#E5DACE] text-[#4A3B2C] font-semibold"
                   : "text-[#666] hover:bg-[#FAF3E0] hover:text-[#4A3B2C]"
               }`
            }
          >
            <Library size={20} />
            <span>Your Library</span>
          </NavLink>
        </div>

        {/* Your Collection */}
        <div>
          <h3 className="px-4 text-xs font-bold text-[#999] uppercase tracking-wider mb-2">
            Your Collection
          </h3>
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#666] hover:bg-[#FAF3E0] hover:text-[#4A3B2C] transition-all duration-200 text-left">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8050e0] to-[#502890] flex items-center justify-center opacity-80">
                <Heart size={14} className="text-white fill-current" />
              </div>
              <span>Liked Songs</span>
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#666] hover:bg-[#FAF3E0] hover:text-[#4A3B2C] transition-all duration-200 text-left">
              <div className="w-8 h-8 rounded-lg bg-[#E5DACE] flex items-center justify-center">
                <PlusSquare size={16} className="text-[#4A3B2C]" />
              </div>
              <span>Create Playlist</span>
            </button>
          </div>
        </div>

        {/* Playlists Scroller */}
        <div>
          <h3 className="px-4 text-xs font-bold text-[#999] uppercase tracking-wider mb-2">
            Playlists
          </h3>
          <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar">
            {[
              "Morning Flow",
              "Deep Focus",
              "Sleep Sounds",
              "Nature Ambience",
              "Meditation 101",
            ].map((playlist, idx) => (
              <a
                key={idx}
                href="#"
                className="block px-4 py-2 text-sm text-[#666] hover:text-[#4A3B2C] transition-colors truncate"
              >
                {playlist}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* 3. Footer / User Profile */}
      <div className="p-4 border-t border-[#E5DACE]">
        <div className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FAF3E0] transition-colors cursor-pointer group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#C4A484] flex items-center justify-center text-white font-bold text-sm">
              {user.name.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-[#4A3B2C] group-hover:text-[#8B7355] transition-colors">
                {user.name}
              </span>
              <span className="text-[10px] text-[#999]">Premium Plan</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="text-[#999] hover:text-[#C4A484] transition-colors p-1"
            title="Log out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};
