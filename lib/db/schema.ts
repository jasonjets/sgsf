import { index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/** One row per person who has ever submitted a form, deduplicated by email. */
export const contacts = pgTable("contacts", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * Every form submission. Shared fields are columns; form-specific fields live
 * in `payload`, typed by the form's Zod schema in lib/forms/schemas.ts, so
 * they can move into dedicated tables when the SGSF platform is built.
 */
export const submissions = pgTable(
  "submissions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    formType: text("form_type").notNull(),
    contactId: uuid("contact_id").references(() => contacts.id),
    name: text("name"),
    email: text("email").notNull(),
    phone: text("phone"),
    payload: jsonb("payload").$type<Record<string, unknown>>().notNull().default({}),
    consent: jsonb("consent").$type<Record<string, boolean>>().notNull().default({}),
    status: text("status").notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("submissions_form_type_idx").on(t.formType), index("submissions_created_at_idx").on(t.createdAt)],
);

export type Submission = typeof submissions.$inferSelect;

/**
 * Small key/value store for third-party credentials that change over time.
 * Constant Contact issues a new refresh token on every refresh, so the latest
 * one is kept here rather than in an environment variable.
 */
export const integrationTokens = pgTable("integration_tokens", {
  name: text("name").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
