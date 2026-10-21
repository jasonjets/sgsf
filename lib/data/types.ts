// Domain model for SGSF. Zeffy and Constant Contact shapes live in their
// integration folders; these are the records SGSF's own database will own.

export type ID = string;

export type Program = "40/40 Mentorship" | "IMPACT";
export type Channel = "email" | "sms";
export type Lang = "en" | "es";

export interface Consents {
  program: boolean;
  media: boolean;
  sms: boolean;
  signedAt?: string;
}

export interface Girl {
  id: ID;
  firstName: string;
  lastName: string;
  grade: number; // 5–12
  age: number;
  school: string;
  program: Program;
  cohort: string;
  mentorId: ID | null;
  parentId: ID;
  interests: string[];
  joinedAt: string;
  consents: Consents;
  stemCourses: string[];
  collegePlan: string | null;
  checkinToken: string;
  /** Program instruction hours this year (workshops, camps, labs). */
  programHours: number;
  /** STEM-interest survey, 1–5, at program start and latest. */
  survey: { pre: number; post: number };
}

export type MentorStage = "Applied" | "Screening" | "Training" | "Matched" | "Active" | "Closed";

export interface Mentor {
  id: ID;
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  field: string;
  email: string;
  stage: MentorStage;
  appliedAt: string;
  backgroundCheck: { status: "clear" | "pending" | "not started"; expiresAt?: string };
  trainingModulesDone: number; // of TRAINING_MODULES.length
  codeOfConductSigned: boolean;
  hoursLogged: number;
  menteeIds: ID[];
  closedReason?: string;
}

export interface Parent {
  id: ID;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  language: Lang;
  girlIds: ID[];
}

export interface CheckIn {
  id: ID;
  girlId: ID;
  kind: "weekly" | "monthly";
  /** ISO date of the Monday the check-in went out (weekly) or the 1st (monthly). */
  periodStart: string;
  channel: Channel;
  sentAt: string;
  opened: boolean;
  clicked: boolean;
  respondedAt: string | null;
  mood: 1 | 2 | 3 | 4 | 5 | null;
  note: string | null;
}

export interface Touchpoint {
  id: ID;
  mentorId: ID;
  girlId: ID;
  date: string;
  kind: "Video call" | "In person" | "Message" | "Event";
  minutes: number;
  summary: string;
}

export interface MessageThread {
  id: ID;
  mentorId: ID;
  girlId: ID;
  messages: { from: "mentor" | "mentee" | "staff"; at: string; body: string; flagged?: boolean }[];
}

export interface SgsfEvent {
  id: ID;
  name: string;
  date: string;
  location: string;
  zeffyCampaignId: ID | null;
  capacity: number;
  registered: number;
  attendedGirlIds: ID[];
  audience: "Girls" | "Families" | "Donors" | "Mentors" | "Everyone";
}

export type ScholarshipStage = "Submitted" | "Under review" | "Finalist" | "Awarded" | "Not selected";

export interface ScholarshipApplication {
  id: ID;
  girlId: ID;
  submittedAt: string;
  stage: ScholarshipStage;
  essayTitle: string;
  gpa: number;
  intendedMajor: string;
  scores: { reviewer: string; academics: number; essay: number; need: number; involvement: number }[];
  award: number;
}

export interface Alumna {
  id: ID;
  name: string;
  classOf: number;
  college: string;
  major: string;
  stemMajor: boolean;
  status: "In college" | "STEM career" | "Non-STEM career" | "Grad school";
  employer?: string;
  ambassador: boolean;
}

export interface SponsorGoal {
  label: string;
  target: number;
  unit: "girls" | "%" | "hours" | "events";
  metric: string; // key resolved by lib/outcomes
}

export interface Sponsor {
  id: ID;
  name: string;
  program: string;
  amount: number;
  since: number;
  renewal: string;
  contact: string;
  goals: SponsorGoal[];
}

export interface Automation {
  id: ID;
  name: string;
  type: CampaignType;
  channel: Channel | "email+sms";
  audience: string;
  cadence: string;
  approval: "auto" | "review";
  status: "active" | "paused" | "draft";
  nextSend: string | null;
  tone: string;
  lastResult?: { sent: number; openRate: number; responseRate?: number; clickRate: number };
}

export type CampaignType =
  | "Weekly Girls Newsletter"
  | "Monthly Check-in"
  | "Event Promo"
  | "Donor Thank-you"
  | "Second-gift Nurture"
  | "Lapsed-donor Win-back"
  | "Scholarship Deadline"
  | "Mentor Digest";
