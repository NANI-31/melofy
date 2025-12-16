import { Router } from "express";
import { authenticate } from "../../middlewares";
import { validate } from "../../middlewares";
import { getMyProfile, updateMyProfile } from "./user.controller";
import { updateProfileSchema } from "./user.validator";

const router = Router();

router.get("/me", authenticate, getMyProfile);

router.patch(
  "/me",
  authenticate,
  validate(updateProfileSchema),
  updateMyProfile
);

export default router;
