import { PrismaNeonHttp } from "@prisma/adapter-neon";
import { PrismaClient } from "@/lib/generated/prisma/client";

let cached: PrismaClient | null = null;

/**
 * Lazily create the Prisma client with the Neon HTTP adapter (fetch-based —
 * no WebSockets, works on serverless runtimes including Cloudflare Workers).
 * Returns null when DATABASE_URL is not configured so the site can run
 * without a database (static content + graceful form fallback).
 */
export function getPrisma(): PrismaClient | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!cached) {
    cached = new PrismaClient({
      adapter: new PrismaNeonHttp(url, { arrayMode: true, fullResults: true }),
    });
  }
  return cached;
}
