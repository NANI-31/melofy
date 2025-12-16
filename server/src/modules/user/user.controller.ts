import { Request, Response } from "express";
import { asyncHandler, ApiResponse } from "../../utils";
import { userService } from "./user.service";

export const getMyProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const profile = await userService.getProfile(req.user!.id);

    res
      .status(200)
      .json(new ApiResponse(200, profile, "Profile fetched successfully"));
  }
);

export const updateMyProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const profile = await userService.updateProfile(req.user!.id, req.body);

    res
      .status(200)
      .json(new ApiResponse(200, profile, "Profile updated successfully"));
  }
);
