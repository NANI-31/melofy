import { UserModel } from "../../models";
import { ApiError } from "../../utils";
import { UpdateProfilePayload, UserProfile } from "./user.types";

class UserService {
  async getProfile(userId: string): Promise<UserProfile> {
    const user = await UserModel.findById(userId);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      createdAt: user.createdAt,
    };
  }

  async updateProfile(
    userId: string,
    payload: UpdateProfilePayload
  ): Promise<UserProfile> {
    const user = await UserModel.findById(userId);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (payload.name !== undefined) {
      user.name = payload.name;
    }

    if (payload.avatar !== undefined) {
      user.avatar = payload.avatar;
    }

    await user.save();

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      createdAt: user.createdAt,
    };
  }
}

export const userService = new UserService();
