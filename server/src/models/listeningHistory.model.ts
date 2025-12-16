import { Schema, model, Document, Types } from "mongoose";

export interface ListeningHistoryDocument extends Document {
  userId: Types.ObjectId;
  songId: Types.ObjectId;
  playedAt: Date;
}

const listeningHistorySchema = new Schema<ListeningHistoryDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    songId: {
      type: Schema.Types.ObjectId,
      ref: "Song",
      required: true,
      index: true,
    },

    playedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
);

export const ListeningHistoryModel = model<ListeningHistoryDocument>(
  "ListeningHistory",
  listeningHistorySchema
);
