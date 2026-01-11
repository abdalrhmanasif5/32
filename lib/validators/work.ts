import { z } from "zod";

export const workSchema = z.object({
  titleAr: z.string().min(2),
  titleEn: z.string().min(2),
  slug: z
    .string()
    .min(3)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/i, "Slug must be URL-safe"),
  category: z.string().min(2),
  location: z.string().min(2),
  year: z.number().int().min(1900).max(2100),
  descriptionAr: z.string().min(5),
  descriptionEn: z.string().min(5),
  coverImage: z.string().min(1),
  gallery: z
    .array(
      z.object({
        imagePath: z.string().min(1),
        captionAr: z.string().max(191).optional().or(z.literal("")),
        captionEn: z.string().max(191).optional().or(z.literal("")),
        durationTextAr: z.string().max(191).optional().or(z.literal("")),
        durationTextEn: z.string().max(191).optional().or(z.literal("")),
        takenAt: z.string().optional().or(z.literal("")), // ISO or yyyy-mm-dd
        order: z.number().int().min(0).optional()
      })
    )
    .default([])
});

export type WorkInput = z.infer<typeof workSchema>;

