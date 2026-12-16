"use client";

import Link from "next/link";
import { useState } from "react";
import { GRADES, JOIN_PROGRAMS, SPONSOR_INTERESTS, STEM_FIELDS, VOLUNTEER_INTERESTS } from "@/lib/forms/schemas";
import { CheckboxGroup, ConsentCheckbox, Row, SelectField, TextAreaField, TextField } from "./fields";
import { FormShell } from "./form-shell";

const thanks = (n?: string) => (n ? `Thank you, ${n}!` : "Thank you!");

function NameEmailPhone({ phoneRequired = false }: { phoneRequired?: boolean }) {
  return (
    <>
      <Row>
        <TextField name="firstName" label="First name" required autoComplete="given-name" />
        <TextField name="lastName" label="Last name" required autoComplete="family-name" />
      </Row>
      <Row>
        <TextField name="email" label="Email" type="email" required autoComplete="email" />
        <TextField name="phone" label="Phone" type="tel" required={phoneRequired} autoComplete="tel" inputMode="tel" />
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
      <CheckboxGroup name="interests" label="How would you like to get involved?" options={VOLUNTEER_INTERESTS} required />
      <TextField name="availability" label="When are you usually available?" hint="For example: weekday evenings, Saturdays" />
      <TextAreaField name="message" label="Anything else we should know?" rows={3} />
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
      <Row>
        <TextField name="employer" label="Employer" required autoComplete="organization" />
        <TextField name="jobTitle" label="Job title" required autoComplete="organization-title" />
      </Row>
      <Row>
        <SelectField name="field" label="Your field" options={STEM_FIELDS} required />
        <TextField name="linkedin" label="LinkedIn profile" type="url" autoComplete="url" />
      </Row>
      <TextAreaField name="why" label="Why do you want to mentor a SUPERGirl?" required rows={4} />
      <ConsentCheckbox name="agreeScreening">
        I understand that mentors work with minors and agree to SGSF’s screening, including a background check, and to youth-safety training.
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
        <TextField name="role" label="Your role" autoComplete="organization-title" />
      </Row>
      <SelectField name="interest" label="I’m interested in" options={SPONSOR_INTERESTS} required />
      <TextAreaField name="message" label="Tell us more" rows={4} />
    </FormShell>
  );
}

type JoinProgram = keyof typeof JOIN_PROGRAMS;

export function JoinForm({ defaultProgram }: { defaultProgram?: JoinProgram }) {
  const [program, setProgram] = useState<JoinProgram | "">(defaultProgram ?? "");
  const isGirlsProgram = program === "mentor-membership";

  return (
    <FormShell
      formType="join"
      submitLabel="Submit application"
      successTitle={thanks}
      successBody="We’ve received the application. Our team will review it and contact you about next steps."
    >
      <SelectField
        name="program"
        label="Program"
        options={JOIN_PROGRAMS}
        required
        defaultValue={program}
        onChange={(v) => setProgram(v as JoinProgram)}
      />

      {isGirlsProgram && (
        <>
          <p className="rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
            The mentorship program is for girls ages 10–17, so a <strong>parent or guardian</strong> completes this application. We
            only ask for your daughter’s first name, age, grade and school.
          </p>
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold">Parent or guardian</legend>
            <NameEmailPhone phoneRequired={false} />
          </fieldset>
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold">Your daughter</legend>
            <Row>
              <TextField name="girlFirstName" label="Her first name" required autoComplete="off" />
              <TextField name="girlAge" label="Her age" type="number" inputMode="numeric" min={10} max={17} required />
            </Row>
            <Row>
              <SelectField name="grade" label="Grade" options={GRADES} required />
              <TextField name="school" label="School" required autoComplete="off" />
            </Row>
          </fieldset>
          <TextAreaField name="message" label="What is she excited to explore?" rows={3} />
          <ConsentCheckbox name="isGuardian">I am this girl’s parent or legal guardian.</ConsentCheckbox>
          <ConsentCheckbox name="consentContact">
            SGSF may contact me by email or phone about this application and the program. See our{" "}
            <Link href="/privacy" className="font-medium underline underline-offset-2">
              privacy policy
            </Link>
            .
          </ConsentCheckbox>
        </>
      )}

      {program && !isGirlsProgram && (
        <>
          <NameEmailPhone />
          <Row>
            <TextField name="school" label="College or university" required />
            <TextField name="major" label="Major or degree" required />
          </Row>
          <TextField name="gradYear" label="Expected graduation year" type="number" inputMode="numeric" min={2000} max={2040} required />
          <TextAreaField name="message" label="What are you hoping to gain?" rows={3} />
          <ConsentCheckbox name="isAdult">I am 18 or older.</ConsentCheckbox>
        </>
      )}

      {!program && <p className="text-sm text-muted-foreground">Choose a program to see the application.</p>}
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
      successBody="Watch your inbox for SGSF news and events."
    >
      <TextField name="email" label="Email address" type="email" required autoComplete="email" />
    </FormShell>
  );
}
