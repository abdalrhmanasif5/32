import { z } from "zod";

export const packageSchema = z.object({
  nameAr: z.string().min(2),
  nameEn: z.string().min(2),
  priceTextAr: z.string().min(2),
  priceTextEn: z.string().min(2),
  featuresAr: z.array(z.string().min(1)).default([]),
  featuresEn: z.array(z.string().min(1)).default([]),
  isPopular: z.boolean().default(false)
});

export type PackageInput = z.infer<typeof packageSchema>;

