import React, { useState } from "react";
import {
  User,
  Mail,
  Lock,
  RefreshCcw,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks";
export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { register, isLoading: loading } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    register({ name, email, password });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FDF6F0] p-4 font-['Manrope']">
      <div className="w-full max-w-275 h-175 bg-[#FAF3E0] rounded-[30px] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Side - Visual & Philosophy */}
        <div className="w-full md:w-5/12 relative hidden md:block group overflow-hidden">
          <div className="absolute inset-0 bg-[#C4A484]/20 z-10"></div>
          <div className="absolute inset-0 bg-linear-to-t from-[#C4A484]/90 via-[#C4A484]/40 to-transparent z-20"></div>

          <img
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop"
            alt="Woman meditating in sunlight"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Subtle wave overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#A08060] to-transparent opacity-60 z-20"></div>

          <div className="relative z-30 h-full flex flex-col justify-end p-12 text-[#4A3B2C]">
            <div className="bg-white/30 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center mb-6 shadow-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
              </svg>
            </div>

            <blockquote className="font-['Playfair_Display'] text-3xl font-medium leading-normal mb-4 italic text-[#2D2D2D]">
              "Music creates a space where the soul can breathe and the mind can
              rest."
            </blockquote>

            <p className="text-[#4A3B2C] text-xs font-bold tracking-widest uppercase opacity-80">
              — The Melodia Philosophy
            </p>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12 overflow-y-auto bg-[#FDF6F0]">
          <div className="max-w-md mx-auto">
            <h1 className="text-3xl font-['Playfair_Display'] text-[#2D2D2D] mb-2 font-semibold">
              Create Your Account
            </h1>
            <p className="text-[#666] mb-8 text-sm leading-relaxed">
              Tune into wellness. Join a community dedicated to healing through
              sound.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#4A3B2C]">
                  Full Name
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999] group-focus-within:text-[#C4A484] transition-colors">
                    <User size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white border border-[#E5DACE] rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#4A3B2C]">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999] group-focus-within:text-[#C4A484] transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white border border-[#E5DACE] rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#4A3B2C]">
                    Password
                  </label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999] group-focus-within:text-[#C4A484] transition-colors">
                      <Lock size={18} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-12 pr-10 py-3 bg-white border border-[#E5DACE] rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#C4A484] transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#4A3B2C]">
                    Confirm Password
                  </label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999] group-focus-within:text-[#C4A484] transition-colors">
                      <RefreshCcw size={18} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full pl-12 pr-10 py-3 bg-white border border-[#E5DACE] rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#C4A484] transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 mt-2">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 w-4 h-4 rounded border-[#E5DACE] text-[#C4A484] focus:ring-[#C4A484]"
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-[#666] leading-tight cursor-pointer"
                >
                  I agree to the{" "}
                  <a href="#" className="text-[#C4A484] hover:underline">
                    Terms of Service
                  </a>{" "}
                  &{" "}
                  <a href="#" className="text-[#C4A484] hover:underline">
                    Privacy Policy
                  </a>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-linear-to-r from-[#C4A484] to-[#A08060] text-white rounded-xl font-medium shadow-lg shadow-[#C4A484]/30 hover:shadow-xl hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  "Creating Account..."
                ) : (
                  <>
                    Start Listening <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E5DACE]/60"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#FDF6F0] px-4 text-[#999] tracking-wider">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-[#E5DACE] rounded-xl hover:bg-[#FAF3E0] transition-colors text-[#4A3B2C] text-sm font-medium shadow-sm hover:shadow">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-[#E5DACE] rounded-xl hover:bg-[#FAF3E0] transition-colors text-[#4A3B2C] text-sm font-medium shadow-sm hover:shadow">
                <img
                  src="https://www.svgrepo.com/show/448234/apple.svg"
                  alt="Apple"
                  className="w-5 h-5"
                />
                Apple
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-[#666]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#4A3B2C] font-bold hover:text-[#C4A484] transition-colors"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
