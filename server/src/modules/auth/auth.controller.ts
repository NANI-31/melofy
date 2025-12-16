/// <reference path="../../types/express.d.ts" />
import { Request, Response } from "express";
import { asyncHandler, ApiResponse } from "../../utils";
import { authService } from "./auth.service";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.register(req.body);

  res
    .status(201)
    .json(new ApiResponse(201, result, "User registered successfully"));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body);

  res.status(200).json(new ApiResponse(200, result, "Login successful"));
});

export const refreshToken = asyncHandler(
  async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    const tokens = await authService.refreshToken(refreshToken);

    res.status(200).json(new ApiResponse(200, tokens, "Token refreshed"));
  }
);

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  await authService.logout(req.user!.id, refreshToken);

  res.status(200).json(new ApiResponse(200, "Logged out successfully"));
});
