"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ANNUAL_INCOME,
  EMPLOYMENT_STATUS,
  GRADES,
  HOUSEHOLD_SIZE,
  JOIN_PROGRAMS,
  MATCHING_EMPLOYER,
  SPONSOR_INTERESTS,
  STEM_FIELDS,
  VOLUNTEER_DAYS,
  VOLUNTEER_INTERESTS,
  VOLUNTEER_TIMES,
} from "@/lib/forms/schemas";
import { CheckboxGroup, ConsentCheckbox, Row, SelectField, TextAreaField, TextField } from "./fields";
import { FormShell } from "./form-shell";

const thanks = (n?: string) => (n ? `Thank you, ${n}!` : "Thank you!");

const MATCHING_LABEL = "Is your employer a matching organization?";

function NameEmailPhone() {
  return (
    <>
      <Row>
        <TextField name="firstName" label="First name" required autoComplete="given-name" />
        <TextField name="lastName" label="Last name" required autoComplete="family-name" />
      </Row>
      <Row>
        <TextField name="email" label="Email" type="email" required autoComplete="email" />
        <TextField name="phone" label="Direct cell number" type="tel" required autoComplete="tel" inputMode="tel" />
      </Row>
    </>
  );
}

export function ContactForm() {
  return (
    <FormShell formType="contact" submitLabel="Send message" successTitle={thanks} successBody="Your message is on its way. Our team will get back to you soon.">
      <NameEmailPhone />
      <TextAreaField name="message" label="What’s on your mind?" required rows={5} />
    </FormShell>
  );
}

export function VolunteerForm() {
  return (
    <FormShell formType="volunteer" submitLabel="Sign up to volunteer" successTitle={thanks} successBody="We’ll be in touch about upcoming volunteer opportunities.">
      <NameEmailPhone />
      <Row>
        <TextField name="employer" label="Employer" required autoComplete="organization" />
        <TextField name="jobTitle" label="Job title / position" required autoComplete="organization-title" />
      </Row>
      <SelectField name="employerMatching" label={MATCHING_LABEL} options={MATCHING_EMPLOYER} required />
      <CheckboxGroup name="interests" label="Where would you like to get involved?" options={VOLUNTEER_INTERESTS} required />
      <CheckboxGroup name="days" label="What days reflect your availability to volunteer?" options={VOLUNTEER_DAYS} required />
      <CheckboxGroup name="times" label="What time best reflects your availability to volunteer?" options={VOLUNTEER_TIMES} required />
      <TextAreaField name="shined" label="In past volunteering experiences, where have you SHINED the most?" required rows={3} />
      <TextAreaField name="message" label="What else would you like to share?" rows={3} />
    </FormShell>
  );
}

export function MentorForm() {
  return (
    <FormShell
      formType="mentor"
      submitLabel="Apply to mentor"
      successTitle={thanks}
      successBody="We’ve received your mentor application. Our team will contact you about next steps, including screening and training."
    >
      <NameEmailPhone />
      <SelectField
        name="employmentStatus"
        label="Are you currently employed or retired?"
        hint="If retired, please list your most recent employer and position/title below."
        options={EMPLOYMENT_STATUS}
        required
      />
      <Row>
        <TextField name="employer" label="Employer" required autoComplete="organization" />
        <TextField name="jobTitle" label="Job title / position" required autoComplete="organization-title" />
      </Row>
      <SelectField name="employerMatching" label={MATCHING_LABEL} options={MATCHING_EMPLOYER} required />
      <Row>
        <SelectField name="field" label="Your field" options={STEM_FIELDS} required />
        <TextField name="linkedin" label="LinkedIn profile" type="url" required autoComplete="url" />
      </Row>
      <TextAreaField name="why" label="Why mentor with SGSF?" required rows={4} />
      <ConsentCheckbox name="agreeScreening">
        I understand that mentors work with minors, and I agree to SGSF’s screening, which includes a national background check and youth-safety risk
        management training.
      </ConsentCheckbox>
    </FormShell>
  );
}

export function SponsorForm() {
  return (
    <FormShell
      formType="sponsor"
      submitLabel="Request sponsorship info"
      successTitle={thanks}
      successBody="A member of our team will follow up with sponsorship and partnership details."
    >
      <NameEmailPhone />
      <Row>
        <TextField name="organization" label="Company or organization" required autoComplete="organization" />
        <TextField name="role" label="Your role" required autoComplete="organization-title" />
      </Row>
      <SelectField name="interest" label="I’m interested in" options={SPONSOR_INTERESTS} required />
      <TextAreaField name="message" label="Is there anything else you’d like to share?" rows={4} />
    </FormShell>
  );
}

type JoinProgram = keyof typeof JOIN_PROGRAMS;

export function JoinForm({ defaultProgram }: { defaultProgram?: JoinProgram }) {
  const [program, setProgram] = useState<JoinProgram | "">(defaultProgram ?? "");
  // Programs for 8th – 12th graders: a parent or guardian completes the form (no child contact details).
  const isParentForm = program === "mentor-membership" || program === "global-pen-pal";
  const isPenPal = program === "global-pen-pal";

  return (
    <FormShell
      formType="join"
      submitLabel={isParentForm ? "Join the waiting list" : "Submit application"}
      successTitle={thanks}
      successBody={
        isPenPal
          ? "You’re on the SGSF Global STEM Pal Program waiting list. We’ll review your answers and share program details as soon as they’re ready."
          : isParentForm
            ? "You’re on the #SUPERGirlsInSTEM waiting list. We’ll review your answers, keep you in the loop and invite you to our next Community IMPACT Activation (CIA)."
            : "We’ve received the application. Our team will review it and contact you about next steps."
      }
    >
      <SelectField
        name="program"
        label="Program"
        options={JOIN_PROGRAMS}
        required
        defaultValue={program}
        onChange={(v) => setProgram(v as JoinProgram)}
      />

      {isParentForm && (
        <>
          <p className="rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
            {isPenPal
              ? "Our SGSF Global STEM Pal Program, SGSF’s newest program, is open to all students in 8th – 12th grade, so a "
              : "Our #SUPERGirlsInSTEM Mentorship Program is designed for 8th – 12th grade girls desiring to explore STEM as a career path, so a "}
            <strong>parent or guardian</strong> completes this form. <strong>Please Note:</strong> This step allows us to view the applicant’s alignment
            to SGSF’s mission, vision and core values. If selected, a full application will be used to assess program capability.
          </p>
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold">Parent / guardian</legend>
            <NameEmailPhone />
            <SelectField name="employerMatching" label={MATCHING_LABEL} options={MATCHING_EMPLOYER} required />
            <Row>
              <SelectField name="annualIncome" label="Annual average income" options={ANNUAL_INCOME} required />
              <SelectField
                name="householdSize"
                label="How many, at least 6 months out of the year, are living in your home?"
                options={HOUSEHOLD_SIZE}
                required
              />
            </Row>
            <TextField name="homeZip" label="Home ZIP code" inputMode="numeric" required autoComplete="postal-code" />
          </fieldset>
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold">{isPenPal ? "Your student’s information" : "Your daughter’s information"}</legend>
            <Row>
              <TextField name="girlFirstName" label={isPenPal ? "Student’s first name" : "Her first name"} required autoComplete="off" />
              <SelectField name="grade" label="Current grade" options={GRADES} required />
            </Row>
            <Row>
              <TextField name="school" label="Current school" required autoComplete="off" />
              <TextField name="schoolZip" label="Current ZIP code of school" inputMode="numeric" required autoComplete="off" />
            </Row>
          </fieldset>
          <TextAreaField
            name="message"
            label={`What are some topics or opportunities your ${isPenPal ? "student" : "daughter"} is excited to explore?`}
            required
            rows={3}
          />
          <ConsentCheckbox name="isGuardian">I am the applicant’s parent/guardian.</ConsentCheckbox>
          <ConsentCheckbox name="consentContact">
            SGSF may contact me by email or phone about this form and the program. See our{" "}
            <Link href="/privacy" className="font-medium underline underline-offset-2">
              privacy policy
            </Link>
            .
          </ConsentCheckbox>
        </>
      )}

      {program && !isParentForm && (
        <>
          <NameEmailPhone />
          <Row>
            <TextField name="school" label="College or university" required />
            <TextField name="major" label="Major or degree" required />
          </Row>
          <TextField name="gradYear" label="Expected graduation year" type="number" inputMode="numeric" min={2000} max={2040} required />
          <TextAreaField name="message" label="What do you hope to gain?" required rows={3} />
          <ConsentCheckbox name="isAdult">I am 18 or older.</ConsentCheckbox>
        </>
      )}

      {!program && <p className="text-sm text-muted-foreground">Choose a program to see the form.</p>}
    </FormShell>
  );
}

export function NewsletterForm() {
  return (
    <FormShell
      formType="newsletter"
      compact
      submitLabel="Subscribe"
      successTitle={() => "You’re on the list!"}
      successBody="Watch your inbox for SGSF news, updates and events."
    >
      <TextField name="email" label="Email address" type="email" required autoComplete="email" />
    </FormShell>
  );
}

/** Its own list, separate from the newsletter: people who want the next IMPACT Report. */
export function ImpactReportForm() {
  return (
    <FormShell
      formType="impactReport"
      compact
      submitLabel="Keep me in the loop"
      successTitle={() => "You’re on the list!"}
      successBody="We’ll send you our next IMPACT Report as soon as it’s released."
    >
      <TextField name="email" label="Email address" type="email" required autoComplete="email" />
    </FormShell>
  );
}
