import { z } from "zod";

export const searchSchema = z.object({
  query: z.object({
    q: z.string().min(1),
    type: z.enum(["song", "artist", "playlist", "all"]).optional(),
    genre: z.string().optional(),
    artistId: z.string().optional(),
    page: z.coerce.number().min(1).optional(),
    limit: z.coerce.number().min(1).max(50).optional(),
  }),
});
