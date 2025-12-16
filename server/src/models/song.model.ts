import { Schema, model, Document, Types } from "mongoose";

export enum SongStatus {
  ACTIVE = "active",
  BLOCKED = "blocked",
  DELETED = "deleted",
}

export interface SongDocument extends Document {
  title: string;
  artistId: Types.ObjectId;
  albumId?: Types.ObjectId;
  genre: string;
  duration: number;
  audioUrl: string;
  coverImage?: string;
  playCount: number;
  likes: number;
  status: SongStatus;
  createdAt: Date;
  updatedAt: Date;
}

const songSchema = new Schema<SongDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    artistId: {
      type: Schema.Types.ObjectId,
      ref: "Artist",
      required: true,
      index: true,
    },

    albumId: {
      type: Schema.Types.ObjectId,
      ref: "Album",
    },

    genre: {
      type: String,
      index: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    audioUrl: {
      type: String,
      required: true,
    },

    coverImage: {
      type: String,
    },

    playCount: {
      type: Number,
      default: 0,
    },

    likes: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: Object.values(SongStatus),
      default: SongStatus.ACTIVE,
    },
  },
  {
    timestamps: true,
  }
);

songSchema.index({ title: "text", genre: "text" });

export const SongModel = model<SongDocument>("Song", songSchema);
