import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let cached: ReturnType<typeof create> | null = null;

function create(url: string) {
  return drizzle({ client: neon(url), schema });
}

/** Returns null when DATABASE_URL isn't configured (e.g. a fresh local checkout). */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  cached ??= create(url);
  return cached;
}
