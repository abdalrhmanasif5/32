import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXTAUTH_URL || "http://localhost:3000";

  const works = await prisma.work
    .findMany({
      select: { slug: true, createdAt: true },
      orderBy: { createdAt: "desc" }
    })
    .catch(() => []);

  const staticUrls: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/services`, lastModified: new Date() },
    { url: `${base}/works`, lastModified: new Date() },
    { url: `${base}/packages`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() }
  ];

  const workUrls: MetadataRoute.Sitemap = (works as any[]).map((w) => ({
    url: `${base}/works/${w.slug}`,
    lastModified: w.createdAt ?? new Date()
  }));

  return [...staticUrls, ...workUrls];
}

