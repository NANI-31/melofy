import apiClient from "@/services/apiClient";
import type { LoginPayload, RegisterPayload, AuthUser } from "./auth.types";

interface AuthResponse {
  user: AuthUser;
  token: string;
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const res = await apiClient.post("/auth/login", payload);
    return res.data.data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const res = await apiClient.post("/auth/register", payload);
    return res.data.data;
  },

  async getMe(): Promise<AuthUser> {
    const res = await apiClient.get("/auth/me");
    return res.data.data;
  },

  async logout(): Promise<void> {
    await apiClient.post("/auth/logout");
  },
};
