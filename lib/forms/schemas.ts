import { z } from "zod";

// One schema per form, used in the browser (instant feedback) and again on the
// server (the only check that counts). Keep fields to what SGSF actually needs.

const name = z.string().trim().min(1, "Required").max(100, "Too long");
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")).pipe(z.string().max(254));
const phone = z
  .string()
  .trim()
  .max(30, "Too long")
  .regex(/^[\d\s()+.-]*$/, "Enter a valid phone number")
  .optional()
  .transform((v) => v || undefined);
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "Too long")
    .optional()
    .transform((v) => v || undefined);
const message = (min = 1) => z.string().trim().min(min, min > 1 ? `Please write at least ${min} characters` : "Required").max(5000, "Too long");
const checked = (msg: string) => z.literal(true, { message: msg });

export const STEM_FIELDS = [
  "Engineering",
  "Computer science / IT",
  "Data science / AI",
  "Energy",
  "Healthcare / medicine",
  "Life sciences",
  "Physical sciences",
  "Mathematics / finance",
  "Business / entrepreneurship",
  "Other",
] as const;

export const VOLUNTEER_INTERESTS = [
  "Events",
  "Workshops & STEM activities",
  "Speaking / career panels",
  "Photography & media",
  "Administrative support",
] as const;

export const SPONSOR_INTERESTS = [
  "Program sponsorship",
  "Event sponsorship (e.g. SUPERLady Soirée)",
  "School partnership",
  "Internship host",
  "In-kind donation",
  "Other",
] as const;

export const JOIN_PROGRAMS = {
  "mentor-membership": "#SUPERGirls in STEM Mentorship (girls 10–17)",
  "collegiate-ambassadors": "Collegiate Ambassador Program (CAPs)",
  internships: "Project-Based Internship",
} as const;

export const GRADES = ["5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"] as const;

export const contactSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  phone,
  message: message(10),
});

export const volunteerSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  phone,
  interests: z.array(z.enum(VOLUNTEER_INTERESTS)).min(1, "Pick at least one"),
  availability: optionalText(500),
  message: optionalText(2000),
});

export const mentorSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  phone,
  employer: z.string().trim().min(1, "Required").max(150),
  jobTitle: z.string().trim().min(1, "Required").max(150),
  field: z.enum(STEM_FIELDS, { message: "Choose a field" }),
  linkedin: z
    .string()
    .trim()
    .max(300)
    .optional()
    .transform((v) => v || undefined)
    .pipe(z.url({ message: "Enter a full URL, starting with https://" }).optional()),
  why: message(20),
  agreeScreening: checked("Mentors working with minors must agree to screening"),
});

export const sponsorSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  phone,
  organization: z.string().trim().min(1, "Required").max(150),
  role: optionalText(150),
  interest: z.enum(SPONSOR_INTERESTS, { message: "Choose one" }),
  message: optionalText(5000),
});

/**
 * Program applications. The mentorship program is for girls 10–17, so it is always
 * completed by a parent or guardian: we collect the adult's contact details
 * and only the girl's first name, age, grade and school (no child email or
 * phone), which keeps us clear of collecting personal info directly from
 * children under 13 (COPPA).
 */
const parentApplication = z.object({
  program: z.literal("mentor-membership"),
  firstName: name,
  lastName: name,
  email,
  phone,
  girlFirstName: name,
  girlAge: z.coerce.number({ message: "Enter her age" }).int().min(10, "The program is for girls 10–17").max(17, "The program is for girls 10–17"),
  grade: z.enum(GRADES, { message: "Choose a grade" }),
  school: z.string().trim().min(1, "Required").max(150),
  message: optionalText(2000),
  isGuardian: checked("A parent or legal guardian must complete this form"),
  consentContact: checked("We need your permission to contact you about the program"),
});

const adultApplication = z.object({
  program: z.enum(["collegiate-ambassadors", "internships"]),
  firstName: name,
  lastName: name,
  email,
  phone,
  school: z.string().trim().min(1, "Required").max(150),
  major: z.string().trim().min(1, "Required").max(150),
  gradYear: z.coerce.number({ message: "Enter a year" }).int().min(2000).max(2040),
  message: optionalText(2000),
  isAdult: checked("You must be 18 or older to apply for this program"),
});

export const joinSchema = z.discriminatedUnion("program", [parentApplication, adultApplication], { message: "Choose a program" });

export const newsletterSchema = z.object({
  email,
  firstName: optionalText(100),
});

export const formSchemas = {
  contact: contactSchema,
  volunteer: volunteerSchema,
  mentor: mentorSchema,
  sponsor: sponsorSchema,
  join: joinSchema,
  newsletter: newsletterSchema,
} as const;

export type FormType = keyof typeof formSchemas;
export const FORM_TYPES = Object.keys(formSchemas) as FormType[];

export const FORM_LABELS: Record<FormType, string> = {
  contact: "Contact",
  volunteer: "Volunteer",
  mentor: "Mentor application",
  sponsor: "Sponsor / partner inquiry",
  join: "Program application",
  newsletter: "Newsletter signup",
};

const MULTI_FIELDS = new Set(["interests"]);
const CHECKBOX_FIELDS = new Set(["agreeScreening", "isGuardian", "consentContact", "isAdult"]);

/** FormData → plain object in the shape the schemas expect. */
export function fromFormData(fd: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of new Set(fd.keys())) {
    if (key.startsWith("$") || key === "cf-turnstile-response" || key === "company_website") continue;
    if (MULTI_FIELDS.has(key)) out[key] = fd.getAll(key).map(String);
    else if (CHECKBOX_FIELDS.has(key)) out[key] = fd.get(key) === "on";
    else out[key] = String(fd.get(key) ?? "");
  }
  for (const key of CHECKBOX_FIELDS) if (!(key in out)) out[key] = false;
  for (const key of MULTI_FIELDS) if (!(key in out)) out[key] = [];
  return out;
}

export type FieldErrors = Record<string, string>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "_form");
    out[key] ??= issue.message;
  }
  return out;
}
