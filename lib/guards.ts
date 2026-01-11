import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getAdminSession() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;
  const id = (session?.user as any)?.id;
  if (!session || !id || role !== "admin") return null;
  return session;
}

