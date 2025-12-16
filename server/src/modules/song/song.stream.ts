import fs from "fs";
import path from "path";
import { Request, Response } from "express";
import { SongModel } from "../../models";
import { ApiError } from "../../utils";
import { songService } from "./song.service";

export const streamSong = async (req: Request, res: Response) => {
  const songId = req.params.id;
  const range = req.headers.range;

  if (!range) {
    throw new ApiError(416, "Range header required");
  }

  const song = await SongModel.findById(songId);

  if (!song) {
    throw new ApiError(404, "Song not found");
  }

  // Example: audio stored locally
  const audioPath = path.resolve(song.audioUrl);

  const audioSize = fs.statSync(audioPath).size;

  const CHUNK_SIZE = 10 ** 6; // 1MB
  const start = Number(range.replace(/\D/g, ""));
  const end = Math.min(start + CHUNK_SIZE, audioSize - 1);

  const contentLength = end - start + 1;

  const headers = {
    "Content-Range": `bytes ${start}-${end}/${audioSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": contentLength,
    "Content-Type": "audio/mpeg",
  };

  res.writeHead(206, headers);

  const stream = fs.createReadStream(audioPath, { start, end });

  stream.pipe(res);

  // Increase play count only once (first chunk)
  if (start === 0) {
    songService.incrementPlayCount(songId);
  }
};
