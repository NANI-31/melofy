import { Schema, model, Document, Types } from "mongoose";

export interface AlbumDocument extends Document {
  title: string;
  artistId: Types.ObjectId;
  songs: Types.ObjectId[];
  coverImage?: string;
  releaseDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const albumSchema = new Schema<AlbumDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    artistId: {
      type: Schema.Types.ObjectId,
      ref: "Artist",
      required: true,
      index: true,
    },

    songs: [
      {
        type: Schema.Types.ObjectId,
        ref: "Song",
      },
    ],

    coverImage: {
      type: String,
    },

    releaseDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const AlbumModel = model<AlbumDocument>("Album", albumSchema);
