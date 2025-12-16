import { z } from "zod";

export const createPlaylistSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    isPublic: z.boolean().optional(),
  }),
});

export const updatePlaylistSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    isPublic: z.boolean().optional(),
  }),
});
