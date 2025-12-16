import { Schema, model, Document, Types } from "mongoose";

export interface PlaylistDocument extends Document {
  name: string;
  ownerId: Types.ObjectId;
  songs: Types.ObjectId[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const playlistSchema = new Schema<PlaylistDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    songs: [
      {
        type: Schema.Types.ObjectId,
        ref: "Song",
      },
    ],

    isPublic: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const PlaylistModel = model<PlaylistDocument>(
  "Playlist",
  playlistSchema
);
