import { Router } from "express";
import { authenticate, authorize, upload, validate } from "../../middlewares";
import { UserRole } from "../../models";
import { uploadSong } from "./song.controller";
import { streamSong } from "./song.stream";
import { uploadSongSchema } from "./song.validator";

const router = Router();

router.post(
  "/upload",
  authenticate,
  authorize(UserRole.ARTIST),
  upload.single("audio"),
  validate(uploadSongSchema),
  uploadSong
);

router.get("/:id/stream", streamSong);

export default router;
