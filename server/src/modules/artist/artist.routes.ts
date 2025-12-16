import { Router } from "express";
import { authenticate, authorize, validate } from "../../middlewares";
import { UserRole } from "../../models";
import { onboardArtist, getArtistDashboard } from "./artist.controller";
import { artistOnboardingSchema } from "./artist.validator";

const router = Router();

// Onboarding: User → Artist
router.post(
  "/onboard",
  authenticate,
  validate(artistOnboardingSchema),
  onboardArtist
);

// Artist dashboard
router.get(
  "/dashboard",
  authenticate,
  authorize(UserRole.ARTIST),
  getArtistDashboard
);

export default router;
