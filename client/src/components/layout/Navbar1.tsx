import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { AudioWaveform, Search, Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Browse", path: "/browse" },
    { name: "Playlists", path: "/playlists" },
    { name: "Moods", path: "/moods" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="w-full bg-[#FDF6F0] border-b border-[#E5DACE]/50 sticky top-0 z-50 font-['Manrope']">
      <div className="max-w-350 mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#E5DACE] rounded-full flex items-center justify-center group-hover:bg-[#d4c5b5] transition-colors">
            <AudioWaveform className="text-[#8B7355]" size={20} />
          </div>
          <span className="font-['Playfair_Display'] text-2xl font-bold text-[#4A3B2C] tracking-tight">
            SoundBath
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-[#8B7355] relative py-1
                                ${
                                  isActive
                                    ? "text-[#4A3B2C] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#C4A484] after:rounded-full"
                                    : "text-[#666]"
                                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-[#4A3B2C] hover:text-[#8B7355] transition-colors">
            <Search size={22} strokeWidth={2} />
          </button>

          <div className="h-6 w-px bg-[#E5DACE]"></div>

          <Link
            to="/auth/login"
            className="text-[#4A3B2C] text-sm font-semibold hover:text-[#8B7355] transition-colors"
          >
            Log In
          </Link>

          <button
            onClick={() => navigate("/auth/register")}
            className="px-6 py-2.5 bg-[#C4A484] hover:bg-[#b09375] text-white text-sm font-semibold rounded-full shadow-md shadow-[#C4A484]/20 transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#4A3B2C]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FDF6F0] border-b border-[#E5DACE] animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-medium transition-colors
                                    ${
                                      isActive
                                        ? "text-[#8B7355]"
                                        : "text-[#4A3B2C]"
                                    }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <hr className="border-[#E5DACE]" />
            <Link
              to="/auth/login"
              className="text-[#4A3B2C] font-semibold text-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              Log In
            </Link>
            <button
              onClick={() => {
                navigate("/auth/register");
                setIsMenuOpen(false);
              }}
              className="w-full py-3 bg-[#C4A484] text-white font-semibold rounded-xl"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
