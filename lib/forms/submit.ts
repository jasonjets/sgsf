"use server";

import { addToConstantContact } from "@/lib/constant-contact";
import { getDb } from "@/lib/db";
import { contacts, submissions } from "@/lib/db/schema";
import { sendSubmissionEmails } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";
import { FORM_TYPES, flattenErrors, formSchemas, fromFormData, type FieldErrors, type FormType } from "./schemas";

export type FormState =
  | { status: "idle" }
  | { status: "success"; firstName?: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors };

const CONSENT_KEYS = ["agreeScreening", "isGuardian", "consentContact", "isAdult"] as const;

export async function submitForm(_prev: FormState, fd: FormData): Promise<FormState> {
  const formType = String(fd.get("$formType") ?? "") as FormType;
  if (!FORM_TYPES.includes(formType)) return { status: "error", message: "Unknown form." };

  // Honeypot: real people never see or fill this field.
  if (String(fd.get("company_website") ?? "").length > 0) return { status: "success" };

  const parsed = formSchemas[formType].safeParse(fromFormData(fd));
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: flattenErrors(parsed.error) };
  }

  const human = await verifyTurnstile((fd.get("cf-turnstile-response") as string | null) ?? null);
  if (!human) return { status: "error", message: "We couldn’t verify you’re human. Please try again." };

  const db = getDb();
  if (!db) {
    console.error("[forms] DATABASE_URL is not set; submission not saved");
    return { status: "error", message: "Sorry, the form isn’t available right now. Please email us instead." };
  }

  const data = parsed.data as Record<string, unknown> & { email: string; firstName?: string; lastName?: string; phone?: string };
  const consent: Record<string, boolean> = {};
  const payload: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if ((CONSENT_KEYS as readonly string[]).includes(k)) consent[k] = v === true;
    else if (!["firstName", "lastName", "email", "phone"].includes(k)) payload[k] = v;
  }

  try {
    const [contact] = await db
      .insert(contacts)
      .values({ email: data.email, firstName: data.firstName, lastName: data.lastName, phone: data.phone })
      .onConflictDoUpdate({
        target: contacts.email,
        set: {
          ...(data.firstName ? { firstName: data.firstName } : {}),
          ...(data.lastName ? { lastName: data.lastName } : {}),
          ...(data.phone ? { phone: data.phone } : {}),
          updatedAt: new Date(),
        },
      })
      .returning({ id: contacts.id });

    await db.insert(submissions).values({
      formType,
      contactId: contact?.id,
      name: [data.firstName, data.lastName].filter(Boolean).join(" ") || null,
      email: data.email,
      phone: data.phone ?? null,
      payload,
      consent,
    });
  } catch (err) {
    console.error("[forms] failed to save submission", err);
    return { status: "error", message: "Sorry, something went wrong saving your form. Please try again or email us." };
  }

  // Both log their own failures and never throw: the submission is already saved.
  await Promise.all([sendSubmissionEmails(formType, data), addToConstantContact(formType, data)]);
  return { status: "success", firstName: data.firstName };
}
