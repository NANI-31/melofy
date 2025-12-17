import React, { useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks";
import { redirectByRole } from "@/utils/redirectByRole";

export default function Login() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { login, user, isLoading: loading } = useAuth();

  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate(redirectByRole(user.role), { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ email, password });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FDF6F0] p-4 font-['Manrope']">
      <div className="w-full max-w-250 h-150 bg-[#FAF3E0] rounded-[30px] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Login Image Section */}
        <div className="w-full md:w-5/12 relative hidden md:block">
          <div className="absolute inset-0 bg-linear-to-b from-[#8B7355]/80 to-[#4A3B2C]/90 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop"
            alt="Spa essentials with towel and soap"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Wave pattern overlay */}
          <div
            className="absolute inset-0 z-20 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 10px, #fff 10px, #fff 11px)",
            }}
          ></div>

          <div className="relative z-30 h-full flex flex-col justify-end p-10 text-white">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6">
              <div className="flex items-end gap-0.75 h-5 pb-1">
                <div className="w-1 bg-white h-2 animate-pulse"></div>
                <div className="w-1 bg-white h-4 animate-pulse delay-75"></div>
                <div className="w-1 bg-white h-3 animate-pulse delay-100"></div>
                <div className="w-1 bg-white h-5 animate-pulse delay-150"></div>
                <div className="w-1 bg-white h-2 animate-pulse delay-200"></div>
              </div>
            </div>
            <h2 className="text-4xl font-['Playfair_Display'] mb-4 italic">
              Rhythm of life.
            </h2>
            <p className="text-white/80 text-sm font-light leading-relaxed">
              Discover curated soundscapes designed for focus, relaxation, and
              emotional balance.
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-center bg-[#FDF6F0]">
          <div className="max-w-md mx-auto w-full">
            <h1 className="text-4xl font-['Playfair_Display'] text-[#2D2D2D] mb-2">
              Welcome Back
            </h1>
            <p className="text-[#666] mb-8">
              Tune in to your personalized dashboard.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#4A3B2C]">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white border border-[#E5DACE] rounded-full focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999]"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999]">
                    @
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#4A3B2C]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white border border-[#E5DACE] rounded-full focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#C4A484] transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-[#E5DACE] text-[#C4A484] focus:ring-[#C4A484]"
                  />
                  <span className="text-[#666]">Remember me</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[#666] hover:text-[#C4A484] transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-linear-to-r from-[#C4A484] to-[#A08060] text-white rounded-full font-medium shadow-lg shadow-[#C4A484]/30 hover:shadow-xl hover:scale-[1.01] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E5DACE]"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#FDF6F0] px-4 text-[#999] tracking-wider">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#E5DACE] rounded-full hover:bg-[#FAF3E0] transition-colors text-[#4A3B2C] text-sm font-medium">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#E5DACE] rounded-full hover:bg-[#FAF3E0] transition-colors text-[#4A3B2C] text-sm font-medium">
                <img
                  src="https://www.svgrepo.com/show/448234/apple.svg"
                  alt="Apple"
                  className="w-5 h-5"
                />
                Apple
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-[#666]">
              New to Melody?{" "}
              <Link
                to="/register"
                className="text-[#C4A484] font-medium hover:underline"
              >
                Start your trial
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
