import { z } from "zod";

export const uploadSongSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    genre: z.string().min(1),
    duration: z.number().positive(),
  }),
});
