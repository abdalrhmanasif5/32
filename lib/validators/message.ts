import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب"),
  phone: z.string().min(8, "رقم الهاتف مطلوب"),
  email: z.string().email("بريد غير صحيح").optional().or(z.literal("")),
  subject: z.string().min(2, "الموضوع مطلوب"),
  message: z.string().min(5, "الرسالة مطلوبة")
});

export type MessageInput = z.infer<typeof messageSchema>;

