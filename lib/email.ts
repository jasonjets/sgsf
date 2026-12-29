import "server-only";
import { Resend } from "resend";
import { site } from "@/content/site";
import { FORM_LABELS, type FormType } from "@/lib/forms/schemas";

// Plain-text emails only: submitted values are never rendered as HTML.

let client: Resend | null = null;
const resend = () => {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client ??= new Resend(key);
  return client;
};

const from = () => process.env.EMAIL_FROM ?? `${site.name} <no-reply@supergirlsshine.com>`;
const notifyTo = () => (process.env.SGSF_NOTIFY_EMAIL ?? site.email).split(",").map((s) => s.trim()).filter(Boolean);

const LABELS: Record<string, string> = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  phone: "Direct cell number",
  message: "Message",
  interests: "Where they want to get involved",
  days: "Available days",
  times: "Available times",
  shined: "Where they have SHINED most",
  employer: "Employer",
  jobTitle: "Job title / position",
  employmentStatus: "Employed or retired",
  employerMatching: "Employer is a matching organization",
  field: "STEM field",
  linkedin: "LinkedIn",
  why: "Why they want to mentor",
  organization: "Organization",
  role: "Role",
  interest: "Interested in",
  program: "Program",
  annualIncome: "Annual average income",
  householdSize: "People living in the home",
  homeZip: "Home ZIP code",
  girlFirstName: "Student’s first name",
  grade: "Grade",
  school: "School",
  schoolZip: "School ZIP code",
  major: "Major",
  gradYear: "Graduation year",
};

const SKIP = new Set(["agreeScreening", "isGuardian", "consentContact", "isAdult"]);

function summarize(data: Record<string, unknown>) {
  return Object.entries(data)
    .filter(([k, v]) => !SKIP.has(k) && v !== undefined && v !== "")
    .map(([k, v]) => `${LABELS[k] ?? k}: ${Array.isArray(v) ? v.join(", ") : String(v)}`)
    .join("\n");
}

const CONFIRMATIONS: Partial<Record<FormType, { subject: string; body: string }>> = {
  contact: { subject: "We got your message", body: "Thank you for reaching out to SUPERGirls SHINE Foundation. A member of our team will get back to you soon." },
  volunteer: { subject: "Thanks for volunteering with SGSF", body: "Thank you for offering your time to SUPERGirls SHINE Foundation! Our team will contact you about upcoming volunteer opportunities." },
  mentor: { subject: "Your SGSF mentor application", body: "Thank you for applying to mentor with SUPERGirls SHINE Foundation. Our team will review your application and contact you about next steps, including screening and training." },
  sponsor: { subject: "Thanks for your interest in partnering with SGSF", body: "Thank you for your interest in supporting SUPERGirls SHINE Foundation. A member of our team will follow up with sponsorship and partnership details." },
  impactReport: {
    subject: "You’re on the list for SGSF’s IMPACT Report",
    body: `Thank you for your interest in SUPERGirls SHINE Foundation’s IMPACT. We’ll send you our next IMPACT Report as soon as it’s released. In the meantime, you can read our latest report here: ${site.url}/impact#report`,
  },
  join: { subject: "Your SGSF program application", body: "Thank you for your interest in a SUPERGirls SHINE Foundation program. Our team will review your answers and contact you about next steps, including invitations to our Community IMPACT Activations (CIA)." },
};

/** Sends the SGSF notification and the submitter's confirmation. Never throws. */
export async function sendSubmissionEmails(formType: FormType, data: Record<string, unknown> & { email: string; firstName?: string }) {
  const r = resend();
  if (!r) {
    console.warn(`[email] RESEND_API_KEY not set; skipped emails for ${formType} submission`);
    return;
  }
  const who = [data.firstName, data.lastName].filter(Boolean).join(" ") || data.email;
  const jobs: Promise<unknown>[] = [];

  // Mailing-list signups don't notify SGSF one by one; they're listed in the admin page.
  if (formType !== "newsletter" && formType !== "impactReport") {
    jobs.push(
      r.emails.send({
        from: from(),
        to: notifyTo(),
        replyTo: data.email,
        subject: `New ${FORM_LABELS[formType].toLowerCase()}: ${who}`,
        text: `A new ${FORM_LABELS[formType].toLowerCase()} was submitted on the website.\n\n${summarize(data)}\n\nView all submissions: ${site.url}/admin/submissions`,
      }),
    );
  }

  const conf = CONFIRMATIONS[formType];
  if (conf) {
    jobs.push(
      r.emails.send({
        from: from(),
        to: data.email,
        replyTo: site.email,
        subject: conf.subject,
        text: `Hi ${data.firstName ?? "there"},\n\n${conf.body}\n\nWith gratitude,\n${site.name}\n${site.url}`,
      }),
    );
  }

  const results = await Promise.allSettled(jobs);
  for (const res of results) {
    if (res.status === "rejected") console.error("[email] send failed", res.reason);
    else if ((res.value as { error?: unknown })?.error) console.error("[email] send failed", (res.value as { error: unknown }).error);
  }
}
