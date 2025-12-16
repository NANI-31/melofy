import { Schema, model, Document, Types } from "mongoose";

export interface ArtistDocument extends Document {
  userId: Types.ObjectId;
  artistName: string;
  bio?: string;
  profileImage?: string;
  followersCount: number;
  totalStreams: number;
  createdAt: Date;
  updatedAt: Date;
}

const artistSchema = new Schema<ArtistDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    artistName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    bio: {
      type: String,
    },

    profileImage: {
      type: String,
    },

    followersCount: {
      type: Number,
      default: 0,
    },

    totalStreams: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const ArtistModel = model<ArtistDocument>("Artist", artistSchema);
