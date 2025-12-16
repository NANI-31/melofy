import { z } from "zod";

export const artistOnboardingSchema = z.object({
  body: z.object({
    artistName: z.string().min(2),
    bio: z.string().max(500).optional(),
    profileImage: z.string().url().optional(),
  }),
});
