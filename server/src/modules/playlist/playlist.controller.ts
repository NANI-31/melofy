import { Request, Response } from "express";
import { asyncHandler, ApiResponse } from "../../utils";
import { playlistService } from "./playlist.service";

export const createPlaylist = asyncHandler(
  async (req: Request, res: Response) => {
    const playlist = await playlistService.createPlaylist(
      req.user!.id,
      req.body
    );

    res.status(201).json(new ApiResponse(201, playlist, "Playlist created"));
  }
);

export const getMyPlaylists = asyncHandler(
  async (req: Request, res: Response) => {
    const playlists = await playlistService.getMyPlaylists(req.user!.id);

    res.status(200).json(new ApiResponse(200, playlists, "Playlists fetched"));
  }
);

export const getPublicPlaylist = asyncHandler(
  async (req: Request, res: Response) => {
    const playlist = await playlistService.getPublicPlaylist(req.params.id);

    res.status(200).json(new ApiResponse(200, playlist, "Playlist fetched"));
  }
);

export const updatePlaylist = asyncHandler(
  async (req: Request, res: Response) => {
    const playlist = await playlistService.updatePlaylist(
      req.user!.id,
      req.params.id,
      req.body
    );

    res.status(200).json(new ApiResponse(200, playlist, "Playlist updated"));
  }
);

export const deletePlaylist = asyncHandler(
  async (req: Request, res: Response) => {
    await playlistService.deletePlaylist(req.user!.id, req.params.id);

    res.status(200).json(new ApiResponse(200, "Playlist deleted"));
  }
);

export const addSongToPlaylist = asyncHandler(
  async (req: Request, res: Response) => {
    const playlist = await playlistService.addSong(
      req.user!.id,
      req.params.id,
      req.params.songId
    );

    res
      .status(200)
      .json(new ApiResponse(200, playlist, "Song added to playlist"));
  }
);

export const removeSongFromPlaylist = asyncHandler(
  async (req: Request, res: Response) => {
    const playlist = await playlistService.removeSong(
      req.user!.id,
      req.params.id,
      req.params.songId
    );

    res
      .status(200)
      .json(new ApiResponse(200, playlist, "Song removed from playlist"));
  }
);
