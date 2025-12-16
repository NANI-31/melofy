import { Request, Response } from "express";
import { asyncHandler, ApiResponse } from "../../utils";
import { artistService } from "./artist.service";

export const onboardArtist = asyncHandler(
  async (req: Request, res: Response) => {
    const artist = await artistService.onboardArtist(req.user!.id, req.body);

    res
      .status(201)
      .json(new ApiResponse(201, artist, "Artist onboarded successfully"));
  }
);

export const getArtistDashboard = asyncHandler(
  async (req: Request, res: Response) => {
    const dashboard = await artistService.getDashboard(req.user!.id);

    res
      .status(200)
      .json(new ApiResponse(200, dashboard, "Artist dashboard fetched"));
  }
);
