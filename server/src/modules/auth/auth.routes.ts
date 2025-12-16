import { Router } from "express";
import { login, logout, refreshToken, register } from "./auth.controller";
import { validate, authenticate } from "../../middlewares";
import {
  loginSchema,
  refreshTokenSchema,
  registerSchema,
  logoutSchema,
} from "./auth.validator";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/refresh-token", validate(refreshTokenSchema), refreshToken);
router.post("/logout", validate(logoutSchema), authenticate, logout);

export default router;
