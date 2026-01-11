import { NextResponse } from "next/server";
import path from "path";
import crypto from "crypto";
import { promises as fs } from "fs";

import { getAdminSession } from "@/lib/guards";

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

function safeExt(mime: string) {
  if (mime === "image/jpeg") return "jpg";
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  return null;
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Invalid form data" }, { status: 400 });

  const file = form.get("file");
  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "File is required" }, { status: 400 });
  }

  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File too large" }, { status: 400 });
  }

  const ext = safeExt(file.type);
  if (!ext) return NextResponse.json({ error: "Invalid file type" }, { status: 400 });

  const bytes = Buffer.from(await file.arrayBuffer());
  let name = `${crypto.randomUUID()}.${ext}`;

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadDir, { recursive: true });
  try {
    await fs.writeFile(path.join(uploadDir, name), bytes, { flag: "wx" });
  } catch (e: any) {
    // If collision (extremely unlikely), retry once.
    if (e?.code === "EEXIST") {
      name = `${crypto.randomUUID()}.${ext}`;
      await fs.writeFile(path.join(uploadDir, name), bytes, { flag: "wx" });
    } else {
      throw e;
    }
  }

  return NextResponse.json({ ok: true, path: `/uploads/${name}` });
}

