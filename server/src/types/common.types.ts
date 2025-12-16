import { Types } from "mongoose";

export type MongoId = Types.ObjectId | string;

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export interface BaseDocument {
  _id: MongoId;
  createdAt: Date;
  updatedAt: Date;
}

export type SortOrder = "asc" | "desc";
