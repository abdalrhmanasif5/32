import { z } from "zod";

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z
    .string()
    .min(10, "كلمة المرور يجب أن تكون 10 أحرف على الأقل")
    .regex(/[A-Z]/, "يجب أن تحتوي على حرف كبير")
    .regex(/[a-z]/, "يجب أن تحتوي على حرف صغير")
    .regex(/[0-9]/, "يجب أن تحتوي على رقم")
    .regex(/[^A-Za-z0-9]/, "يجب أن تحتوي على رمز")
});

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

