import bcrypt from "bcryptjs";
import { UserModel, UserRole } from "../../models";
import { ApiError } from "../../utils";
import { tokenService } from "../../services";
import { RegisterPayload, LoginPayload, AuthResult } from "./auth.types";

class AuthService {
  async register(payload: RegisterPayload): Promise<AuthResult> {
    const existingUser = await UserModel.findOne({
      email: payload.email,
    });

    if (existingUser) {
      throw new ApiError(409, "User already exists");
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const user = await UserModel.create({
      name: payload.name,
      email: payload.email,
      password: hashedPassword,
      role: payload.role || UserRole.USER,
    });

    const accessToken = tokenService.generateAccessToken({
      userId: user._id.toString(),
      role: user.role,
    });

    const refreshToken = tokenService.generateRefreshToken({
      userId: user._id.toString(),
      role: user.role,
    });

    user.refreshTokens.push(refreshToken);
    await user.save();

    return {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async login(payload: LoginPayload): Promise<AuthResult> {
    const user = await UserModel.findOne({ email: payload.email }).select(
      "+password +refreshTokens"
    );

    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(
      payload.password,
      user.password
    );

    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid credentials");
    }

    const accessToken = tokenService.generateAccessToken({
      userId: user._id.toString(),
      role: user.role,
    });

    const refreshToken = tokenService.generateRefreshToken({
      userId: user._id.toString(),
      role: user.role,
    });

    user.refreshTokens.push(refreshToken);
    await user.save();

    return {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(oldRefreshToken: string) {
    let payload;

    try {
      payload = tokenService.verifyRefreshToken(oldRefreshToken);
    } catch {
      throw new ApiError(401, "Invalid refresh token");
    }

    const user = await UserModel.findById(payload.userId).select(
      "+refreshTokens"
    );

    if (!user) {
      throw new ApiError(401, "User not found");
    }

    // ❌ token reuse detected
    if (!user.refreshTokens.includes(oldRefreshToken)) {
      user.refreshTokens = [];
      await user.save();
      throw new ApiError(403, "Token reuse detected. Login again.");
    }

    // 🔄 ROTATE TOKEN
    user.refreshTokens = user.refreshTokens.filter(
      (token) => token !== oldRefreshToken
    );

    const newAccessToken = tokenService.generateAccessToken({
      userId: user._id.toString(),
      role: user.role,
    });

    const newRefreshToken = tokenService.generateRefreshToken({
      userId: user._id.toString(),
      role: user.role,
    });

    user.refreshTokens.push(newRefreshToken);
    await user.save();

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  async logout(userId: string, refreshToken: string) {
    const user = await UserModel.findById(userId).select("+refreshTokens");

    if (!user) return;

    user.refreshTokens = user.refreshTokens.filter(
      (token) => token !== refreshToken
    );

    await user.save();
  }
}

export const authService = new AuthService();
