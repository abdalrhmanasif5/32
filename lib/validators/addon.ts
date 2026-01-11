import { z } from "zod";

export const addonSchema = z.object({
  titleAr: z.string().min(2),
  titleEn: z.string().min(2),
  priceTextAr: z.string().min(2),
  priceTextEn: z.string().min(2),
  descriptionAr: z.string().min(5),
  descriptionEn: z.string().min(5)
});

export type AddonInput = z.infer<typeof addonSchema>;

