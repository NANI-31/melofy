import apiClient from "./apiClient";
import { type ApiResponse } from "./service.types";
import { type AuthUser } from "@/modules/auth/auth.types";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const authApi = {
  login: (payload: LoginPayload) =>
    apiClient.post<ApiResponse<{ user: AuthUser; token: string }>>(
      "/auth/login",
      payload
    ),

  register: (payload: RegisterPayload) =>
    apiClient.post<ApiResponse<{ user: AuthUser; token: string }>>(
      "/auth/register",
      payload
    ),

  me: () => apiClient.get<ApiResponse<AuthUser>>("/auth/me"),

  logout: () => apiClient.post<ApiResponse<null>>("/auth/logout"),
};
