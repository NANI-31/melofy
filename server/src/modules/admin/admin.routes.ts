import { Router } from "express";
import { authenticate, authorize } from "../../middlewares";
import { UserRole } from "../../models";
import {
  blockUser,
  unblockUser,
  blockArtist,
  removeSong,
  getPlatformStats,
  getTopArtists,
  getTopSongs,
} from "./admin.controller";

const router = Router();

router.use(authenticate, authorize(UserRole.ADMIN));

// User moderation
router.patch("/users/:userId/block", blockUser);
router.patch("/users/:userId/unblock", unblockUser);

// Artist moderation
router.patch("/artists/:artistId/block", blockArtist);

// Song moderation
router.patch("/songs/:songId/remove", removeSong);

// Stats
router.get("/stats", getPlatformStats);
router.get("/stats/top-artists", getTopArtists);
router.get("/stats/top-songs", getTopSongs);

export default router;
