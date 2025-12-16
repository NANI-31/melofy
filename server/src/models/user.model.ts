import { Schema, model, Document, Types } from "mongoose";

export enum UserRole {
  USER = "user",
  ARTIST = "artist",
  ADMIN = "admin",
}

export interface UserDocument extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
  likedSongs: Types.ObjectId[];
  followedArtists: Types.ObjectId[];
  isBlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
  refreshTokens: string[];
}

const userSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.USER,
    },

    avatar: {
      type: String,
    },

    likedSongs: [
      {
        type: Schema.Types.ObjectId,
        ref: "Song",
      },
    ],

    followedArtists: [
      {
        type: Schema.Types.ObjectId,
        ref: "Artist",
      },
    ],

    isBlocked: {
      type: Boolean,
      default: false,
    },
    refreshTokens: {
      type: [String],
      default: [],
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

export const UserModel = model<UserDocument>("User", userSchema);
