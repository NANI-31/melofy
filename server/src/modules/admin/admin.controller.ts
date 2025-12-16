import { Request, Response } from "express";
import { asyncHandler, ApiResponse } from "../../utils";
import { adminService } from "./admin.service";

export const blockUser = asyncHandler(async (req: Request, res: Response) => {
  await adminService.blockUser(req.params.userId);

  res.status(200).json(new ApiResponse(200, "User blocked successfully"));
});

export const unblockUser = asyncHandler(async (req: Request, res: Response) => {
  await adminService.unblockUser(req.params.userId);

  res.status(200).json(new ApiResponse(200, "User unblocked successfully"));
});

export const blockArtist = asyncHandler(async (req: Request, res: Response) => {
  await adminService.blockArtist(req.params.artistId);

  res.status(200).json(new ApiResponse(200, "Artist blocked successfully"));
});

export const removeSong = asyncHandler(async (req: Request, res: Response) => {
  await adminService.removeSong(req.params.songId);

  res.status(200).json(new ApiResponse(200, "Song removed successfully"));
});

export const getPlatformStats = asyncHandler(
  async (_req: Request, res: Response) => {
    const stats = await adminService.getPlatformStats();

    res.status(200).json(new ApiResponse(200, stats, "Platform stats fetched"));
  }
);

export const getTopArtists = asyncHandler(
  async (_req: Request, res: Response) => {
    const artists = await adminService.getTopArtists();

    res.status(200).json(new ApiResponse(200, artists, "Top artists fetched"));
  }
);

export const getTopSongs = asyncHandler(
  async (_req: Request, res: Response) => {
    const songs = await adminService.getTopSongs();

    res.status(200).json(new ApiResponse(200, songs, "Top songs fetched"));
  }
);
