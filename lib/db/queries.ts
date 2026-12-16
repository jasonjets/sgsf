import "server-only";
import { desc, eq } from "drizzle-orm";
import { FORM_TYPES, type FormType } from "@/lib/forms/schemas";
import { getDb } from ".";
import { submissions } from "./schema";

export function parseFormType(v: string | undefined): FormType | undefined {
  return v && (FORM_TYPES as string[]).includes(v) ? (v as FormType) : undefined;
}

export async function listSubmissions(formType?: FormType, limit = 500) {
  const db = getDb();
  if (!db) return null;
  const q = db.select().from(submissions).orderBy(desc(submissions.createdAt)).limit(limit);
  return formType ? q.where(eq(submissions.formType, formType)) : q;
}
