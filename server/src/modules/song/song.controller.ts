import { Request, Response } from "express";
import path from "path";
import { asyncHandler, ApiResponse } from "../../utils";
import { songService } from "./song.service";

export const uploadSong = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new Error("Audio file missing");
  }

  const audioPath = path.join("src/uploads", req.file.filename);

  const song = await songService.uploadSong(req.user!.id, req.body, audioPath);

  res
    .status(201)
    .json(new ApiResponse(201, song, "Song uploaded successfully"));
});
