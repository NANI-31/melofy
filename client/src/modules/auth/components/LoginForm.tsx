import { useState } from "react";
import Button from "@/components/common/Button";
import { Eye, EyeOff } from "lucide-react";

interface Props {
  onSubmit: (email: string, password: string) => void;
  loading: boolean;
}

const LoginForm = ({ onSubmit, loading }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(email, password);
      }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium text-[#4A3B2C]">
          Email Address
        </label>
        <div className="relative">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 bg-white border border-[#E5DACE] rounded-full focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999]">
            @
          </span>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[#4A3B2C]">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="w-full px-4 py-3 bg-white border border-[#E5DACE] rounded-full focus:outline-none focus:border-[#C4A484] focus:ring-1 focus:ring-[#C4A484] text-[#4A3B2C] placeholder-[#999]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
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

      <Button
        loading={loading}
        className="w-full py-3.5 bg-linear-to-r from-[#C4A484] to-[#A08060] text-white rounded-full font-medium shadow-lg shadow-[#C4A484]/30 hover:shadow-xl hover:scale-[1.01] transition-all duration-200"
      >
        Login
      </Button>
    </form>
  );
};

export default LoginForm;
