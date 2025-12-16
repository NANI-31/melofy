import { Request, Response } from "express";
import { asyncHandler, ApiResponse } from "../../utils";
import { searchService } from "./search.service";

export const search = asyncHandler(async (req: Request, res: Response) => {
  const { type = "all" } = req.query as any;

  let result;

  switch (type) {
    case "song":
      result = await searchService.searchSongs(req.query as any);
      break;
    case "artist":
      result = await searchService.searchArtists(req.query as any);
      break;
    case "playlist":
      result = await searchService.searchPlaylists(req.query as any);
      break;
    default:
      result = await searchService.searchAll(req.query as any);
  }

  res.status(200).json(new ApiResponse(200, result, "Search results fetched"));
});
