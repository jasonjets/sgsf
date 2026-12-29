import type { NavItem } from "./types";

// Anything set to null is unknown: the UI hides it rather than showing a
// placeholder. See CONTENT-TODO.md for what SGSF still needs to confirm.

export const site = {
  name: "SUPERGirls SHINE Foundation",
  shortName: "SGSF",
  tagline: "Exposure + Access = Opportunity!",
  description:
    "SGSF is the premiere workforce development pipeline advancing economics through STEM education, mentorships, internships, scholarships, and business entrepreneurships to leadHERship.",
  founded: "March 11, 2016",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://supergirlsshine.com",

  email: "Grow@SUPERGirlsSHINE.com",
  boardEmail: "NomGov@SUPERGirlsSHINE.com",
  phone: null as string | null,
  ein: "47-5124307" as string | null,
  mailingAddress: ["2800 E. Broadway Ste C PMB 318", "Pearland, TX 77581"],
  /** Office at the Ion, Houston. */
  officeAddress: ["Ion Houston", "4201 Main Street, Ste LL018", "Houston, TX 77002"],

  /** Zeffy donation form (Founders Legacy Fund). Embedded on /donate. */
  zeffyDonateUrl: (process.env.NEXT_PUBLIC_ZEFFY_DONATE_URL ||
    "https://www.zeffy.com/en-US/donation-form/sgsfs-founders-legacy-fund-impacting-the-world-together") as string | null,

  /** "Connect with us": the owner's Microsoft Form, until the site's own
   *  forms are connected to the database. */
  connectUrl:
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=q3A7nQ_4wkC-9bVZAvLEIYFQytoNhz9FkVeIK_xvZeBUMEpCVTAzUVJaMFdRUlJFTDIyQ1RWNkFIRy4u",

  /** The one button under the events calendar, standing in for per-event
   *  registration until SGSF has ticket pages. Same form as connectUrl, with
   *  Microsoft's `origin=QRCode` tag, exactly as SGSF supplied it. */
  connectEventsUrl:
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=q3A7nQ_4wkC-9bVZAvLEIYFQytoNhz9FkVeIK_xvZeBUMEpCVTAzUVJaMFdRUlJFTDIyQ1RWNkFIRy4u&origin=QRCode",

  /** Icons are white SVGs in public/images/social/. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/supergirlsshine/", icon: "/images/social/instagram.svg" },
    { label: "Facebook", href: "https://www.facebook.com/SUPERGirlsSHINE/", icon: "/images/social/facebook.svg" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/supergirlsshine", icon: "/images/social/linkedin.svg" },
    { label: "YouTube", href: "https://www.youtube.com/@supergirlsshinefoundation399", icon: "/images/social/youtube.svg" },
  ],
  hashtags: ["#SUPERGirlsSHINE", "#SUPERGirlsInSTEM", "#SUPERGirlsLEAD"],

  /** Slim bar above the header. Set to null to hide. */
  announcement: {
    text: "Community IMPACT Activation Days are open to the public.",
    href: "/events",
    cta: "See events",
  } as { text: string; href: string; cta: string } | null,
};

/** The one menu: header, mobile menu and footer all read from this.
 *  GIVE and Connect with us are buttons in the header (see site-header.tsx). */
export const mainNav: NavItem[] = [
  {
    href: "/about",
    label: "Who We Are",
    children: [
      { href: "/about#mission", label: "Mission" },
      { href: "/about#vision", label: "Vision" },
      { href: "/about#values", label: "Core Values" },
      { href: "/about#herstory", label: "Our HERstory" },
      { href: "/about#board", label: "Board of Directors" },
      { href: "/about#leadership", label: "Our Team" },
    ],
  },
  {
    href: "/programs",
    label: "Programs",
    children: [
      { href: "/programs/mentor-membership", label: "#SUPERGirlsInSTEM Mentorship" },
      { href: "/programs/internships", label: "Project-Based Internship Program" },
      { href: "/programs/global-pen-pal", label: "SGSF Global STEM Pal Program" },
      { href: "/programs", label: "All programs" },
    ],
  },
  { href: "/events", label: "Events", children: [{ href: "/events#calendar", label: "Calendar" }] },
  {
    href: "/impact",
    label: "IMPACT",
    children: [
      { href: "/get-involved#mentor", label: "Mentor / Volunteer" },
      { href: "/alumnae", label: "Alumnae" },
      { href: "/about#sponsors", label: "Sponsors" },
      { href: "/about#partners", label: "Partner Affiliations" },
      { href: "/impact#report", label: "IMPACT Report" },
      { href: "/impact#newsletters", label: "Newsletters" },
    ],
  },
];

export const footerGroups: { title: string; links: NavItem[] }[] = [
  {
    title: "Who We Are",
    links: [
      { href: "/about#mission", label: "Mission & Vision" },
      { href: "/about#values", label: "Core Values" },
      { href: "/about#herstory", label: "Our HERstory" },
      { href: "/about#leadership", label: "Our Team" },
      { href: "/about#partners", label: "Partners" },
      { href: "/about#sponsors", label: "Sponsors" },
    ],
  },
  {
    title: "Programs",
    links: [
      { href: "/programs/mentor-membership", label: "#SUPERGirlsInSTEM Mentorship" },
      { href: "/programs/internships", label: "Project-Based Internship Program" },
      { href: "/programs/global-pen-pal", label: "SGSF Global STEM Pal Program" },
      { href: "/programs", label: "All Programs" },
    ],
  },
  {
    title: "Events & IMPACT",
    links: [
      { href: "/events#calendar", label: "Calendar" },
      { href: "/events#gallery", label: "Photo Galleries" },
      { href: "/impact#report", label: "IMPACT Report" },
      { href: "/impact#newsletters", label: "Newsletters" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { href: "/donate", label: "GIVE" },
      { href: site.connectUrl, label: "Connect With Us", external: true },
      { href: "/get-involved#mentor", label: "Become a Mentor" },
      { href: "/get-involved#volunteer", label: "Volunteer" },
      { href: "/get-involved#sponsor", label: "Sponsor SGSF" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/accessibility", label: "Accessibility" },
];
