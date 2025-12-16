import { Router } from "express";
import { authenticate, validate } from "../../middlewares";
import {
  createPlaylist,
  getMyPlaylists,
  getPublicPlaylist,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
} from "./playlist.controller";
import {
  createPlaylistSchema,
  updatePlaylistSchema,
} from "./playlist.validator";

const router = Router();

router.post("/", authenticate, validate(createPlaylistSchema), createPlaylist);

router.get("/", authenticate, getMyPlaylists);

router.get("/public/:id", getPublicPlaylist);

router.patch(
  "/:id",
  authenticate,
  validate(updatePlaylistSchema),
  updatePlaylist
);

router.delete("/:id", authenticate, deletePlaylist);

router.post("/:id/songs/:songId", authenticate, addSongToPlaylist);

router.delete("/:id/songs/:songId", authenticate, removeSongFromPlaylist);

export default router;
