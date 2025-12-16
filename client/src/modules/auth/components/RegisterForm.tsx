import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  RefreshCcw,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import Button from "@/components/common/Button";

interface Props {
  onSubmit: (name: string, email: string, password: string) => void;
  loading: boolean;
}

const RegisterForm = ({ onSubmit, loading }: Props) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(name, email, password);
      }}
      className="space-y-5"
    >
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
            className="w-full pl-12 pr-4 py-3 bg-white border border-[#E5DACE] rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999] transition-all"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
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
            className="w-full pl-12 pr-4 py-3 bg-white border border-[#E5DACE] rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999] transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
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
              className="w-full pl-12 pr-10 py-3 bg-white border border-[#E5DACE] rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999] transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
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

      <Button
        loading={loading}
        className="w-full py-3.5 bg-linear-to-r from-[#C4A484] to-[#A08060] text-white rounded-xl font-medium shadow-lg shadow-[#C4A484]/30 hover:shadow-xl hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2 mt-4"
      >
        Start Listening <ArrowRight size={18} />
      </Button>
    </form>
  );
};

export default RegisterForm;
