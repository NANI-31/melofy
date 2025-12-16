import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import userRoutes from "../modules/user/user.routes";
import artistRoutes from "../modules/artist/artist.routes";
import songRoutes from "../modules/song/song.routes";
import playlistRoutes from "../modules/playlist/playlist.routes";
import searchRoutes from "../modules/search/search.routes";
import adminRoutes from "../modules/admin/admin.routes";
import healthRoutes from "./health.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/artist", artistRoutes);
router.use("/song", songRoutes);
router.use("/playlist", playlistRoutes);
router.use("/search", searchRoutes);
router.use("/admin", adminRoutes);
router.use("/health", healthRoutes);

export default router;
