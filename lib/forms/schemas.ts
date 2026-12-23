import { z } from "zod";

// One schema per form, used in the browser (instant feedback) and again on the
// server (the only check that counts). Keep fields to what SGSF actually needs.

const name = z.string().trim().min(1, "Required").max(100, "Too long");
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")).pipe(z.string().max(254));
/** SGSF asks for a direct cell number on every form except the newsletter. */
const phone = z.string().trim().min(1, "Required").max(30, "Too long").regex(/^[\d\s()+.-]+$/, "Enter a valid phone number");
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

/** Corporate matching-gift programs: asked on every form that names an employer. */
export const MATCHING_EMPLOYER = ["Yes", "No", "Unsure"] as const;

export const EMPLOYMENT_STATUS = ["Employed", "Retired"] as const;

export const VOLUNTEER_INTERESTS = [
  "Events",
  "Workshops & STEM activities",
  "Speaking / career panels",
  "Photography, Media and or Videography",
  "Administrative support",
] as const;

export const VOLUNTEER_DAYS = ["M, W & or F", "T and or Th", "Saturdays"] as const;

export const VOLUNTEER_TIMES = ["Morning shifts", "Afternoon shifts", "Evening shifts"] as const;

export const SPONSOR_INTERESTS = [
  "Program sponsorship",
  "Community IMPACT Activations (CIA)",
  "School partnership",
  "Internship host",
  "In-kind donation",
  "Other",
] as const;

export const JOIN_PROGRAMS = {
  "mentor-membership": "#SUPERGirlsInSTEM Mentorship",
  internships: "Project-Based Internship Program",
  "global-pen-pal": "SGSF Global STEM Pen Pal Program",
} as const;

export const GRADES = ["8th", "9th", "10th", "11th", "12th"] as const;

export const ANNUAL_INCOME = ["30K – 60K", "61K – 90K", "91K – 120K", "120K plus"] as const;

export const HOUSEHOLD_SIZE = ["1 to 2 people", "2 – 4 people", "4 to 6 people", "6 + people"] as const;

const zip = z.string().trim().regex(/^\d{5}(-\d{4})?$/, "Enter a 5-digit ZIP code");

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
  employer: z.string().trim().min(1, "Required").max(150),
  jobTitle: z.string().trim().min(1, "Required").max(150),
  employerMatching: z.enum(MATCHING_EMPLOYER, { message: "Choose one" }),
  interests: z.array(z.enum(VOLUNTEER_INTERESTS)).min(1, "Pick at least one"),
  days: z.array(z.enum(VOLUNTEER_DAYS)).min(1, "Pick at least one"),
  times: z.array(z.enum(VOLUNTEER_TIMES)).min(1, "Pick at least one"),
  shined: message(10),
  message: optionalText(2000),
});

export const mentorSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  phone,
  employmentStatus: z.enum(EMPLOYMENT_STATUS, { message: "Choose one" }),
  employer: z.string().trim().min(1, "Required").max(150),
  jobTitle: z.string().trim().min(1, "Required").max(150),
  employerMatching: z.enum(MATCHING_EMPLOYER, { message: "Choose one" }),
  field: z.enum(STEM_FIELDS, { message: "Choose a field" }),
  linkedin: z.string().trim().min(1, "Required").max(300).pipe(z.url({ message: "Enter a full URL, starting with https://" })),
  why: message(20),
  agreeScreening: checked("Mentors working with minors must agree to screening"),
});

export const sponsorSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  phone,
  organization: z.string().trim().min(1, "Required").max(150),
  role: z.string().trim().min(1, "Required").max(150),
  interest: z.enum(SPONSOR_INTERESTS, { message: "Choose one" }),
  message: optionalText(5000),
});


/**
 * Program applications. The mentorship program is for girls in 8th–12th grade,
 * so it is always completed by a parent or guardian: we collect the adult's
 * contact details and only the girl's first name, grade, school and school ZIP
 * (no child email or phone), which keeps us clear of collecting personal info
 * directly from children (COPPA).
 *
 * This is a waiting-list step, not the full application: household and interest
 * answers let SGSF assess alignment before inviting her to apply in full.
 */
const parentApplication = z.object({
  program: z.enum(["mentor-membership", "global-pen-pal"]),
  firstName: name,
  lastName: name,
  email,
  phone,
  employerMatching: z.enum(MATCHING_EMPLOYER, { message: "Choose one" }),
  annualIncome: z.enum(ANNUAL_INCOME, { message: "Choose one" }),
  householdSize: z.enum(HOUSEHOLD_SIZE, { message: "Choose one" }),
  homeZip: zip,
  girlFirstName: name,
  grade: z.enum(GRADES, { message: "Choose a grade" }),
  school: z.string().trim().min(1, "Required").max(150),
  schoolZip: zip,
  message: message(10),
  isGuardian: checked("A parent or legal guardian must complete this form"),
  consentContact: checked("We need your permission to contact you about the program"),
});

const adultApplication = z.object({
  program: z.enum(["internships"]),
  firstName: name,
  lastName: name,
  email,
  phone,
  school: z.string().trim().min(1, "Required").max(150),
  major: z.string().trim().min(1, "Required").max(150),
  gradYear: z.coerce.number({ message: "Enter a year" }).int().min(2000).max(2040),
  message: message(10),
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
  /** Same fields as the newsletter, kept as its own list: people asking for IMPACT Reports. */
  impactReport: newsletterSchema,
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
  impactReport: "IMPACT Report signup",
};

const MULTI_FIELDS = new Set(["interests", "days", "times"]);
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
