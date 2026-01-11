import { z } from "zod";

export const settingsSchema = z.object({
  contact: z.object({
    phones: z.array(z.string().min(6)).min(1),
    locationAr: z.string().min(2),
    locationEn: z.string().min(2),
    instagram: z.string().min(2)
  }),
  hero: z.object({
    headlineAr: z.string().min(2),
    headlineEn: z.string().min(2),
    subheadAr: z.string().min(2),
    subheadEn: z.string().min(2)
  }),
  stats: z.object({
    projects: z.number().int().min(0).max(100000),
    years: z.number().int().min(0).max(200),
    satisfaction: z.number().int().min(0).max(100)
  }),
  services: z.array(
    z.object({
      titleAr: z.string().min(2),
      titleEn: z.string().min(2),
      descriptionAr: z.string().min(2),
      descriptionEn: z.string().min(2)
    })
  )
});

export type SettingsInput = z.infer<typeof settingsSchema>;

